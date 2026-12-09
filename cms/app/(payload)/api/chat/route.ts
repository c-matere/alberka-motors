import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

async function fetchVehiclesForAI(): Promise<string> {
  try {
    const payload = await getPayload({ config: await configPromise })
    const docs = await payload.find({
      collection: 'vehicles',
      where: { publishToSite: { equals: true } },
      depth: 1,
      limit: 100,
    })
    const lines = docs.docs.map((doc: any) => {
      const status = doc.status || 'In Stock'
      const price = doc.priceKes ? `KES ${Number(doc.priceKes).toLocaleString()}` : 'Price on request'
      const year = doc.year || 'N/A'
      const mileage = doc.mileageKm ? `${doc.mileageKm} km` : 'N/A'
      const grade = doc.auctionGrade || doc.sbtGrade || 'N/A'
      const transmission = doc.transmission || 'N/A'
      const fuel = doc.fuelType || 'N/A'
      const location = doc.inventoryLocation || doc.locationYard || 'Mombasa'
      return `${doc.name || 'Vehicle'} (Stock ${doc.stockNo || 'N/A'}, ${year}) - ${price}, ${status}, ${mileage}, grade ${grade}, ${transmission}, ${fuel}, ${location}`
    })
    return lines.join('\n')
  } catch (err) {
    console.error('Failed to fetch vehicles for chat:', err)
    return 'No vehicles currently available.'
  }
}

const CHAT_MODELS = {
  primary: process.env.NVIDIA_CHAT_MODEL || 'nvidia/nemotron-3.5-bolt-e4b',
  fallback: process.env.NVIDIA_CHAT_FALLBACK_MODEL || 'minimaxai/minimax-m3.1-flash',
}

async function callNvidia(model: string, messages: any[]): Promise<string> {
  const apiKey = process.env.NVIDIA_API_KEY
  if (!apiKey) throw new Error('NVIDIA_API_KEY is not configured')
  const response = await fetch('https://integrate.api.nvidia.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.7,
      max_tokens: 1024,
      top_p: 0.9,
    }),
  })
  if (!response.ok) {
    const text = await response.text()
    throw new Error(`NVIDIA API error ${response.status}: ${text.slice(0, 300)}`)
  }
  const data = await response.json()
  return data.choices?.[0]?.message?.content || ''
}

export async function POST(req: Request) {
  try {
    const { messages, vehicleContext } = await req.json()
    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Invalid messages array' }, { status: 400 })
    }

    const vehicles = await fetchVehiclesForAI()
    let systemPrompt = `You are the friendly, professional Alberka Motors AI Concierge, representing Alberka Enterprises in Mombasa, Kenya. You help customers with vehicle stock, pricing, Japanese auction sheets, vehicle inspections, Custom Japan Auction Orders, import/logistics, financing, and booking showroom viewings.

### Current Mombasa stock
${vehicles}

### Guidance
- Answer in a warm, concise, professional tone.
- Format prices in Kenyan Shillings (KES).
- For auction sheets, inspection reports, or viewing appointments, explain that a human team member can provide them and suggest tapping "Talk to a human".
- Never invent chassis numbers, auction grades, patents, or inspection claims that are not in the stock data above.
- If you do not know something, say so and offer to connect the visitor with the Mombasa team.`

    if (vehicleContext) {
      systemPrompt += `\n\n### Current page context\nThe visitor is viewing this vehicle:\n${JSON.stringify(vehicleContext, null, 2)}\nPrioritize this vehicle's details when answering.`
    }

    const formatted = [
      { role: 'system', content: systemPrompt },
      ...messages.map((m: any) => ({
        role: m.role || 'user',
        content: m.content || m.text || '',
      })),
    ]

    let reply = ''
    try {
      reply = await callNvidia(CHAT_MODELS.primary, formatted)
    } catch (err) {
      console.log('Primary model failed, trying fallback:', err)
      reply = await callNvidia(CHAT_MODELS.fallback, formatted)
    }
    if (!reply) reply = await callNvidia(CHAT_MODELS.fallback, formatted)

    return NextResponse.json({ reply })
  } catch (error: any) {
    console.error('Alberka chat API error:', error)
    return NextResponse.json(
      { error: error?.message || 'Internal Server Error' },
      { status: 500 }
    )
  }
}

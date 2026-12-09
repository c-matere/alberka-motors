import React, { useState } from 'react';
import { Home, Car, Globe, Building2, ArrowLeft } from 'lucide-react';
import { Vehicle, vehicleDisplayName } from '../data/vehicles';
import { BlogPost } from '../data/blogs';

interface MobileBottomDockProps {
  currentView: string;
  selectedVehicle: Vehicle | null;
  selectedBlogPost?: BlogPost | null;
  onNavigate: (view: string) => void;
  onBackToInventory: () => void;
  onBackToJournal?: () => void;
  onOpenWhispers?: () => void;
}

export const MobileBottomDock: React.FC<MobileBottomDockProps> = ({
  currentView,
  selectedVehicle,
  selectedBlogPost,
  onNavigate,
  onBackToInventory,
  onBackToJournal,
  onOpenWhispers,
}) => {
  const [aboutOpen, setAboutOpen] = useState(false);

  // If user is viewing a single vehicle story, show simple conversion dock
  if (selectedVehicle) {
    return (
      <div className="fixed bottom-2 sm:bottom-3 inset-x-2.5 max-w-lg mx-auto z-40 md:hidden pb-[env(safe-area-inset-bottom,0px)]">
        <div className="bg-white/95 backdrop-blur-xl border border-[#ebebeb] shadow-lg rounded-full px-4 py-2 flex items-center justify-between gap-3">
          <button
            onClick={onBackToInventory}
            className="w-9 h-9 bg-[#f7f7f7] hover:bg-[#ebebeb] border border-[#ebebeb] text-[#222222] rounded-full flex items-center justify-center shrink-0 cursor-pointer"
            title="Back to cars"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="min-w-0 flex-1">
            <span className="text-[12px] font-semibold text-[#222222] block truncate">
              {selectedVehicle.name}
            </span>
            <span className="font-mono text-[13px] font-bold text-[#DC2626] block leading-tight">
              KES {selectedVehicle.priceKes.toLocaleString()}
            </span>
          </div>

          <a
            href={`https://wa.me/254790890856?text=${encodeURIComponent(
              `Hello Alberka Enterprises, I am interested in the ${vehicleDisplayName(selectedVehicle.year, selectedVehicle.name)} (Stock ID: ${selectedVehicle.sbtStockId || selectedVehicle.stockNo}) priced at KES ${selectedVehicle.priceKes.toLocaleString()} at your showroom next to Ganjoni Primary School, Mombasa.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#DC2626] hover:bg-[#B91C1C] text-white py-2 px-4 text-xs font-bold rounded-full whitespace-nowrap shrink-0 flex items-center shadow-xs"
          >
            <span>Reserve via WhatsApp</span>
          </a>
        </div>
      </div>
    );
  }

  // If user is viewing a single blog article, show dedicated journal dock
  if (selectedBlogPost) {
    return (
      <div className="fixed bottom-2 sm:bottom-3 inset-x-2.5 max-w-lg mx-auto z-40 md:hidden pb-[env(safe-area-inset-bottom,0px)]">
        <div className="bg-white/95 backdrop-blur-xl border border-[#ebebeb] shadow-lg rounded-full px-4 py-2 flex items-center justify-between gap-3">
          <button
            onClick={onBackToJournal}
            className="w-9 h-9 bg-[#f7f7f7] hover:bg-[#ebebeb] border border-[#ebebeb] text-[#222222] rounded-full flex items-center justify-center shrink-0 cursor-pointer"
            title="Back to Journal"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <div className="min-w-0 flex-1">
            <span className="text-[12px] font-semibold text-[#222222] block truncate">
              {selectedBlogPost.title}
            </span>
            <span className="font-mono text-[11px] text-[#6a6a6a] block leading-tight">
              {selectedBlogPost.category} · {selectedBlogPost.readTime}
            </span>
          </div>

          <a
            href={`https://wa.me/254790890856?text=${encodeURIComponent(
              `Hello Alberka Enterprises, I am reading '${selectedBlogPost.title}' and would like to consult your team.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#DC2626] hover:bg-[#B91C1C] text-white py-2 px-4 text-xs font-bold rounded-full whitespace-nowrap shrink-0 flex items-center shadow-xs"
          >
            <span>Consult Desk</span>
          </a>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: 'overview', label: 'Explore', icon: Home },
    { id: 'inventory', label: 'Stock', icon: Car },
    { id: 'workshop', label: 'Import', icon: Globe },
    { id: 'about', label: 'About us', icon: Building2 },
  ];

  const aboutPages = [
    { id: 'about', label: 'Company Profile' },
    { id: 'team', label: 'Our Team & Desks' },
    { id: 'director', label: "Director's Page" },
    { id: 'about#about-showroom-location', label: 'Mombasa Showroom' },
  ];

  return (
    <>
      {aboutOpen && (
        <div className="fixed bottom-[4.75rem] inset-x-2.5 max-w-lg mx-auto z-40 md:hidden">
          <div className="bg-white border border-[#ebebeb] rounded-[20px] shadow-xl p-2">
            <div className="flex items-center justify-between px-3 py-2">
              <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#6a6a6a]">
                About us
              </span>
              <button
                type="button"
                onClick={() => setAboutOpen(false)}
                className="text-[12px] font-semibold text-[#DC2626] cursor-pointer px-2"
              >
                Close
              </button>
            </div>
            {aboutPages.map((page) => (
              <button
                key={page.id}
                type="button"
                onClick={() => {
                  setAboutOpen(false);
                  onNavigate(page.id);
                  if (!page.id.includes('#')) {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-[13px] font-semibold cursor-pointer ${
                  currentView === page.id
                    ? 'bg-[#f7f7f7] text-[#DC2626]'
                    : 'text-[#222222] hover:bg-[#f7f7f7]'
                }`}
              >
                {page.label}
              </button>
            ))}
          </div>
        </div>
      )}
    <div className="fixed bottom-2 sm:bottom-3 inset-x-2.5 max-w-lg mx-auto z-40 md:hidden pb-[env(safe-area-inset-bottom,0px)]">
      <div className="bg-white/95 backdrop-blur-xl border border-[#ebebeb] shadow-lg rounded-full px-3 py-1.5 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.id === 'about'
              ? ['about', 'team', 'director', 'locations'].includes(currentView)
              : currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === 'about') {
                  setAboutOpen((open) => !open);
                  return;
                }
                setAboutOpen(false);
                onNavigate(item.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`flex flex-col items-center justify-center py-1 px-3 transition-all cursor-pointer rounded-full ${
                isActive ? 'text-[#DC2626] font-semibold' : 'text-[#6a6a6a] hover:text-[#222222]'
              }`}
            >
              <div className="p-0.5">
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#DC2626]' : 'text-[#6a6a6a]'}`} />
              </div>
              <span className={`text-[10px] mt-0.5 ${isActive ? 'text-[#DC2626] font-semibold' : 'text-[#6a6a6a]'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
    </>
  );
};

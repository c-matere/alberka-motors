import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Bookmark,
  Menu,
  X,
  MessageCircle,
  ArrowRight,
  ChevronDown,
  Building2,
  UserCheck,
  Users,
  MapPin,
  Car,
  Tags,
  Fuel,
  Ship,
  Route,
  FileText,
  BookOpen,
} from 'lucide-react';
import alberkaLogo from '../assets/alberka-logo.png';
import { type Vehicle } from '../data/vehicles';
import { type BlogPost } from '../data/blogs';
import {
  MegaMenuPanel,
  type NavMenuDefinition,
} from './NavMegaMenu';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, param?: string) => void;
  favoritesCount: number;
  onOpenSearch: () => void;
  onOpenFavorites: () => void;
  onOpenWhispers?: () => void;
  vehicles?: Vehicle[];
  posts?: BlogPost[];
  onOpenVehicle?: (vehicle: Vehicle) => void;
  onOpenPost?: (post: BlogPost) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  favoritesCount,
  onOpenSearch,
  onOpenFavorites,
  onOpenWhispers,
  vehicles = [],
  posts = [],
  onOpenVehicle,
  onOpenPost,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const navCenterRef = useRef<HTMLDivElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const hoverTimer = useRef<number | null>(null);

  const clearHoverTimer = () => {
    if (hoverTimer.current !== null) {
      window.clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };

  // Small hover-intent delay so sweeping the cursor across the bar doesn't flash menus.
  const handleMenuEnter = (menuId: string) => {
    clearHoverTimer();
    if (openMenu) {
      setOpenMenu(menuId);
      return;
    }
    hoverTimer.current = window.setTimeout(() => setOpenMenu(menuId), 80);
  };

  const handleMenuLeave = (menuId: string) => {
    clearHoverTimer();
    setOpenMenu((prev) => (prev === menuId ? null : prev));
  };

  // Editorial navigation links with descriptive subtext for the mobile drawer
  const navLinks = [
    { id: 'inventory', index: '01', label: 'Showroom', desc: 'Verified Tokyo stock & Japanese imports' },
    { id: 'workshop', index: '02', label: 'Import Process', desc: 'Direct Tokyo auction bidding, shipping & Mombasa port clearing' },
    { id: 'blog', index: '03', label: 'Journal', desc: 'Technical guides, auction decoding & Kenyan market research' },
    { id: 'about', index: '04', label: 'About Us', desc: 'Est. 2008 · Company profile & CEO Waqas Rafique' },
  ];

  // Live inventory counts keep the Showroom menu factual rather than decorative.
  const inventoryCount = vehicles.length;
  const budgetCount = vehicles.filter((v) => v.priceKes < 2500000).length;
  const hybridCount = vehicles.filter((v) =>
    `${v.fuelType ?? ''} ${v.engine ?? ''}`.toLowerCase().includes('hybrid')
  ).length;
  const mpvCount = vehicles.filter(
    (v) => (v.seats ?? 0) >= 7 || (v.bodyType ?? '').toLowerCase().includes('van')
  ).length;

  const featuredVehicle = vehicles[0];
  const featuredPost = posts.find((p) => p.featured) ?? posts[0];
  const auctionGuide = posts.find((p) => p.slug === 'uss-tokyo-auction-sheet-guide');

  const go = (id: string) => handleLinkClick(id);
  const openSearch = () => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
    onOpenSearch();
  };
  const openFavorites = () => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
    onOpenFavorites();
  };
  const openVehicle = (vehicle: Vehicle) => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
    if (onOpenVehicle) onOpenVehicle(vehicle);
    else onNavigate('inventory');
  };
  const openPost = (post: BlogPost) => {
    setOpenMenu(null);
    setMobileMenuOpen(false);
    if (onOpenPost) onOpenPost(post);
    else onNavigate('blog');
  };

  const navMenus: NavMenuDefinition[] = [
    {
      id: 'inventory',
      label: 'Showroom',
      groups: [
        {
          title: 'Shop the fleet',
          items: [
            {
              label: 'All stock',
              desc: inventoryCount > 0 ? `${inventoryCount} verified units, duty-paid in Mombasa` : 'Verified units, duty-paid in Mombasa',
              icon: Car,
              count: inventoryCount,
              onSelect: () => go('inventory'),
            },
            {
              label: 'Under KES 2.5M',
              desc: budgetCount > 0 ? `${budgetCount} units inside this budget` : 'Units inside this budget',
              icon: Tags,
              count: budgetCount,
              onSelect: () => go('inventory'),
            },
            {
              label: 'Hybrid & fuel savers',
              desc: hybridCount > 0 ? `${hybridCount} hybrid or efficient petrol units` : 'Hybrid and efficient petrol units',
              icon: Fuel,
              count: hybridCount,
              onSelect: () => go('inventory'),
            },
            {
              label: '7–8 seat MPVs',
              desc: mpvCount > 0 ? `${mpvCount} three-row family units` : 'Three-row family units',
              icon: Users,
              count: mpvCount,
              onSelect: () => go('inventory'),
            },
          ],
        },
        {
          title: 'Buying tools',
          items: [
            {
              label: 'Search the fleet',
              desc: 'Filter by model, year, body type and budget',
              icon: Search,
              onSelect: openSearch,
            },
            {
              label: 'Saved vehicles',
              desc: favoritesCount > 0 ? `${favoritesCount} kept for later` : 'Keep a shortlist while you browse',
              icon: Bookmark,
              count: favoritesCount,
              onSelect: openFavorites,
            },
          ],
        },
      ],
      feature: featuredVehicle
        ? {
            eyebrow: 'In the showroom',
            title: featuredVehicle.name,
            desc: `${featuredVehicle.year} · ${featuredVehicle.mileageKm.toLocaleString()} km · KES ${featuredVehicle.priceKes.toLocaleString()}`,
            cta: 'View this unit',
            image: featuredVehicle.heroImage,
            onSelect: () => openVehicle(featuredVehicle),
          }
        : {
            eyebrow: 'Ganjoni, Mombasa',
            title: 'Visit the showroom',
            desc: 'Walk the yard next to Ganjoni Primary School and check the stock in person.',
            cta: 'Showroom details',
            image: '/vehicles/hero-alberka-showroom.jpg',
            onSelect: () => go('about#about-showroom-location'),
          },
    },
    {
      id: 'workshop',
      label: 'Import Process',
      groups: [
        {
          title: 'The process',
          items: [
            {
              label: '6-stage import timeline',
              desc: 'Sourcing → JEVIC/QISJ → RoRo → KRA → NTSA → handover',
              icon: Route,
              onSelect: () => go('workshop#import-timeline'),
            },
            {
              label: 'How Alberka imports',
              desc: 'Direct Tokyo bidding, no broker in between',
              icon: Ship,
              onSelect: () => go('workshop'),
            },
            {
              label: 'Custom Tokyo import',
              desc: 'Specify model, grade, colour and budget',
              icon: FileText,
              onSelect: () => go('workshop#custom-import-form'),
            },
          ],
        },
        {
          title: 'Before you bid',
          items: [
            {
              label: 'Auction sheet guide',
              desc: 'Decode USS grades, panels and interior marks',
              icon: BookOpen,
              onSelect: () => (auctionGuide ? openPost(auctionGuide) : go('blog')),
            },
          ],
        },
      ],
      feature: {
        eyebrow: 'Stage 06 of 06',
        title: '100-point overhaul & nationwide delivery',
        desc: 'Every unit is overhauled at our Mombasa facility, then registered and delivered.',
        cta: 'Walk the timeline',
        tone: 'dark',
        onSelect: () => go('workshop#import-timeline'),
      },
    },
    {
      id: 'blog',
      label: 'Journal',
      align: 'right',
      groups: [
        {
          title: 'Latest articles',
          items:
            posts.length > 0
              ? posts
                  .filter((p) => p.id !== featuredPost?.id)
                  .slice(0, 3)
                  .map((post) => ({
                    label: post.title,
                    desc: `${post.category} · ${post.readTime}`,
                    icon: BookOpen,
                    onSelect: () => openPost(post),
                  }))
              : [
                  {
                    label: 'All articles',
                    desc: 'Technical guides and Kenyan market research',
                    icon: BookOpen,
                    onSelect: () => go('blog'),
                  },
                ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'All articles & guides',
              desc: 'Provenance, engineering, market guides and ownership',
              icon: BookOpen,
              onSelect: () => go('blog'),
            },
          ],
        },
      ],
      feature: featuredPost
        ? {
            eyebrow: `${featuredPost.category} · ${featuredPost.readTime}`,
            title: featuredPost.title,
            desc: featuredPost.excerpt,
            cta: 'Read the article',
            image: featuredPost.coverImage,
            onSelect: () => openPost(featuredPost),
          }
        : undefined,
    },
    {
      id: 'about',
      label: 'About Us',
      align: 'right',
      groups: [
        {
          title: 'The company',
          items: [
            {
              label: 'Company profile',
              desc: 'Est. 2008 · sourcing and purchase plans',
              icon: Building2,
              onSelect: () => go('about'),
            },
            {
              label: "Director's page",
              desc: 'Message from CEO Waqas Rafique',
              icon: UserCheck,
              onSelect: () => go('director'),
            },
            {
              label: 'Our team & desks',
              desc: 'Four specialist desks in Mombasa',
              icon: Users,
              onSelect: () => go('team'),
            },
            {
              label: 'Mombasa showroom',
              desc: 'Next to Ganjoni Primary School',
              icon: MapPin,
              onSelect: () => go('about#about-showroom-location'),
            },
            {
              label: 'Talk to the desk',
              desc: 'Ask about a unit, a Tokyo order or clearance',
              icon: MessageCircle,
              onSelect: () => {
                setOpenMenu(null);
                setMobileMenuOpen(false);
                handleContactClick();
              },
            },
          ],
        },
      ],
      feature: {
        eyebrow: 'Ganjoni, Mombasa',
        title: 'Inspect before you commit',
        desc: 'Walk the yard, read the auction sheet and book a viewing with the desk.',
        cta: 'Showroom details',
        image: '/vehicles/hero-alberka-showroom.jpg',
        onSelect: () => go('about#about-showroom-location'),
      },
    },
  ];

  const menuActive: Record<string, boolean> = {
    inventory: currentView === 'inventory' || currentView === 'hub',
    workshop: currentView === 'workshop',
    blog: currentView === 'blog',
    about: currentView === 'about' || currentView === 'team' || currentView === 'director' || currentView === 'locations',
  };

  // Close the mega menu on outside click or Escape, restoring focus to its trigger.
  useEffect(() => {
    if (!openMenu) return;
    const activeMenu = openMenu;
    const handlePointerDown = (e: MouseEvent) => {
      if (navCenterRef.current && !navCenterRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        triggerRefs.current[activeMenu]?.focus();
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenu]);

  useEffect(() => () => clearHoverTimer(), []);

  // Prevent background body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [mobileMenuOpen]);

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setOpenMenu(null);
    setMobileMenuOpen(false);
    if (!id.includes('#')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleContactClick = () => {
    if (onOpenWhispers) {
      onOpenWhispers();
      setMobileMenuOpen(false);
    } else {
      window.open(
        `https://wa.me/254790890856?text=${encodeURIComponent('Hello Alberka Enterprises, I am inquiring about vehicles at your showroom next to Ganjoni Primary School, Mombasa.')}`,
        '_blank'
      );
    }
  };

  const handleTriggerKeyOpen = (menuId: string, fromKeyboard: boolean) => {
    if (!fromKeyboard) return;
    requestAnimationFrame(() => {
      const panel = document.getElementById(`mega-${menuId}`);
      panel?.querySelector<HTMLButtonElement>('button')?.focus();
    });
  };

  return (
    <>
      <nav className="w-full bg-white border-b border-[#ebebeb] h-20 flex items-center justify-center px-4 sm:px-8 sticky top-0 z-50 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="max-w-[1440px] w-full flex items-center justify-between gap-4">
          
          {/* Left: Brand Logo & Typography */}
          <button
            onClick={() => handleLinkClick('overview')}
            onMouseEnter={() => {
              clearHoverTimer();
              setOpenMenu(null);
            }}
            className="flex items-center gap-3 hover:opacity-90 transition-opacity cursor-pointer shrink-0"
            aria-label="Alberka Enterprises Home"
          >
            <img
              src={alberkaLogo}
              alt="Alberka Enterprises Limited"
              className="h-10 sm:h-12 w-auto object-contain"
            />
            <div className="hidden sm:flex flex-col text-left pl-3 border-l border-[#ebebeb]">
              <span className="font-extrabold text-[15px] tracking-tight text-[#222222] leading-tight">
                ENTERPRISES LIMITED
              </span>
              <span className="font-mono text-[9.5px] tracking-[0.16em] text-[#6a6a6a] leading-none mt-0.5 font-medium">
                QUALITY VEHICLE IMPORTS
              </span>
            </div>
          </button>

          {/* Mobile Quick Search Bar */}
          <button
            onClick={onOpenSearch}
            className="sm:hidden flex-1 flex items-center gap-2.5 bg-white border border-[#ebebeb] shadow-xs rounded-full px-3.5 py-2 text-left cursor-pointer transition-all ml-1 min-w-0"
            title="Search inventory"
            aria-label="Search fleet"
          >
            <Search className="w-4 h-4 text-[#DC2626] shrink-0" />
            <span className="text-[#222222] text-xs font-semibold truncate">Search</span>
          </button>

          {/* Mobile Saved Vehicles */}
          <button
            onClick={onOpenFavorites}
            className="sm:hidden w-9 h-9 shrink-0 rounded-full bg-white border border-[#ebebeb] shadow-xs flex items-center justify-center relative cursor-pointer transition-all"
            title="Saved vehicles"
            aria-label="Saved vehicles"
          >
            <Bookmark className="w-4 h-4 text-[#DC2626]" />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#DC2626] text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
                {favoritesCount}
              </span>
            )}
          </button>

          {/* Center: Airbnb Tab Navigation with descriptive mega menus */}
          <div ref={navCenterRef} className="hidden lg:flex items-center gap-8">
            {navMenus.map((menu) => {
              const isActive = Boolean(menuActive[menu.id]);
              const isOpen = openMenu === menu.id;

              return (
                <div
                  key={menu.id}
                  className="relative"
                  onMouseEnter={() => handleMenuEnter(menu.id)}
                  onMouseLeave={() => handleMenuLeave(menu.id)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                      setOpenMenu((prev) => (prev === menu.id ? null : prev));
                    }
                  }}
                >
                  <button
                    ref={(el) => {
                      triggerRefs.current[menu.id] = el;
                    }}
                    type="button"
                    onClick={(e) => {
                      const willOpen = !isOpen;
                      setOpenMenu(willOpen ? menu.id : null);
                      if (willOpen) handleTriggerKeyOpen(menu.id, e.detail === 0);
                    }}
                    aria-expanded={isOpen}
                    aria-controls={`mega-${menu.id}`}
                    className={`relative py-6 text-sm font-medium transition-colors cursor-pointer select-none whitespace-nowrap inline-flex items-center gap-1 ${
                      isActive
                        ? 'text-[#222222] font-semibold'
                        : 'text-[#6a6a6a] hover:text-[#222222]'
                    }`}
                  >
                    <span>{menu.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                    {isActive && (
                      <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#222222] rounded-full" />
                    )}
                  </button>

                  {isOpen && (
                    <MegaMenuPanel
                      id={`mega-${menu.id}`}
                      menu={menu}
                      onDone={() => setOpenMenu(null)}
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Airbnb Utilities & Host/Order Action */}
          <div
            className="hidden sm:flex items-center gap-2 text-[#222222]"
            onMouseEnter={() => {
              clearHoverTimer();
              setOpenMenu(null);
            }}
          >
            
            {/* 'Direct Japan Order' text link */}
            <button
              onClick={() => handleLinkClick('workshop')}
              className="px-3.5 py-2 rounded-full text-xs font-semibold text-[#222222] hover:bg-[#f7f7f7] transition-colors cursor-pointer whitespace-nowrap"
            >
              Order from Tokyo
            </button>

            {/* Circular Search Button */}
            <button
              onClick={onOpenSearch}
              className="w-10 h-10 rounded-full bg-[#f7f7f7] hover:bg-[#ebebeb] text-[#222222] flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95"
              title="Search fleet (⌘K)"
              aria-label="Search fleet"
            >
              <Search className="w-4 h-4 text-[#222222]" />
            </button>

            {/* Circular Saved Cars Wishlist Button */}
            <button
              onClick={onOpenFavorites}
              className="w-10 h-10 rounded-full bg-[#f7f7f7] hover:bg-[#ebebeb] text-[#222222] flex items-center justify-center transition-all cursor-pointer relative hover:scale-105 active:scale-95"
              title="Saved vehicles"
              aria-label="Saved vehicles"
            >
              <Bookmark className="w-4 h-4 text-[#222222]" />
              {favoritesCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#DC2626] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Circular Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-10 h-10 rounded-full bg-[#f7f7f7] hover:bg-[#ebebeb] text-[#222222] flex items-center justify-center cursor-pointer transition-all hover:scale-105 active:scale-95"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4 text-[#222222]" /> : <Menu className="w-4 h-4 text-[#222222]" />}
            </button>
          </div>

        </div>
      </nav>

      {/* Editorial Luxury Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-20 bg-white/98 backdrop-blur-2xl z-40 p-6 flex flex-col justify-between lg:hidden border-t border-[#ebebeb] text-[#222222] overflow-y-auto animate-slideDown">
          
          {/* Main Editorial Menu Links */}
          <div className="space-y-3 pt-2">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#6a6a6a] block px-2 mb-2 font-medium">
              INDEX // NAVIGATION
            </span>
            
            <div className="space-y-1">
              {navLinks.map((link) => {
                const isActive = Boolean(menuActive[link.id]);
                const menu = navMenus.find((m) => m.id === link.id);
                const subItems = menu ? menu.groups.flatMap((group) => group.items) : [];

                return (
                  <div key={link.id} className="space-y-1">
                    <button
                      onClick={() => handleLinkClick(link.id)}
                      className={`w-full text-left p-3.5 rounded-2xl transition-all flex items-center justify-between group ${
                        isActive
                          ? 'bg-[#DC2626] text-white shadow-xs'
                          : 'hover:bg-[#f7f7f7] border border-transparent'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className={`text-[11px] font-mono font-medium ${isActive ? 'text-white/80' : 'text-[#6a6a6a]'}`}>{link.index}</span>
                          <span className={`text-base font-semibold tracking-tight ${isActive ? 'text-white' : 'text-[#222222]'}`}>
                            {link.label}
                          </span>
                        </div>
                        <p className={`text-xs pl-6 leading-relaxed ${isActive ? 'text-white/90' : 'text-[#6a6a6a]'}`}>
                          {link.desc}
                        </p>
                      </div>

                      <ArrowRight className={`w-4 h-4 transition-transform group-hover:translate-x-1 ${isActive ? 'text-white' : 'text-[#6a6a6a]'}`} />
                    </button>

                    {subItems.length > 0 && (
                      <div className="pl-6 pr-2 grid grid-cols-2 gap-1.5 pb-1">
                        {subItems.map((sub) => (
                          <button
                            key={`${link.id}-${sub.label}`}
                            type="button"
                            onClick={sub.onSelect}
                            className="px-3 py-2 rounded-xl bg-[#f7f7f7] hover:bg-[#ebebeb] text-left text-xs font-semibold text-[#222222] transition-colors cursor-pointer"
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quick Action Utility Bar */}
            <div className="grid grid-cols-2 gap-2.5 pt-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearch();
                }}
                className="p-3 bg-[#f7f7f7] border border-[#ebebeb] hover:border-[#dddddd] rounded-2xl text-left flex items-center gap-2.5 cursor-pointer transition-colors"
              >
                <Search className="w-4 h-4 text-[#6a6a6a] shrink-0" />
                <div>
                  <span className="text-xs font-semibold text-[#222222] block">Search Cars</span>
                  <span className="text-[10px] text-[#6a6a6a]">Quick catalog scan</span>
                </div>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenFavorites();
                }}
                className="p-3 bg-[#f7f7f7] border border-[#ebebeb] hover:border-[#dddddd] rounded-2xl text-left flex items-center gap-2.5 cursor-pointer transition-colors"
              >
                <Bookmark className="w-4 h-4 text-[#6a6a6a] shrink-0" />
                <div>
                  <span className="text-xs font-semibold text-[#222222] block">Saved Cars ({favoritesCount})</span>
                  <span className="text-[10px] text-[#6a6a6a]">Compare selection</span>
                </div>
              </button>
            </div>
          </div>

          {/* Footer & Direct Hotline */}
          <div className="pt-6 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] sm:pb-6 border-t border-zinc-200 space-y-3 mt-6">
            <button
              onClick={handleContactClick}
              className="w-full py-3.5 text-xs sm:text-sm font-semibold justify-center inline-flex items-center gap-2 shadow-sm bg-[#222222] hover:bg-black text-white rounded-full transition-all cursor-pointer active:scale-98"
            >
              <span className="inline-flex items-center justify-center">
                <MessageCircle className="w-4 h-4 text-white fill-white" />
              </span>
              <span>Chat on WhatsApp (0786 000040)</span>
            </button>
            
            <div className="flex items-center justify-center gap-2 text-[11px] text-zinc-500 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600" />
              <span>Showroom: Next to Ganjoni Primary School, Mombasa</span>
            </div>
          </div>

        </div>
      )}
    </>
  );
};

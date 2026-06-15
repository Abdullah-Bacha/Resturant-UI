
import React from 'react';
import { useCartStore } from "../../store/useCartStore";

function Footer() {
  const { isCheckoutStage } = useCartStore();
  if (isCheckoutStage) {
    return null;
  }
  const footerSections = [
    {
      title: "Partner with Wolt",
      links: ["For couriers", "For merchants", "For affiliates"]
    },
    {
      title: "Company",
      links: ["About us", "What we stand for", "Jobs", "Sustainability", "Security", "Investors", "Community Standards"]
    },
    {
      title: "Products",
      links: ["Wolt Drive", "Wolt Market", "Wolt+", "Wolt for Work", "Wolt Ads"]
    },
    {
      title: "Useful links",
      links: ["Support", "Newsroom", "Contact", "Speak up", "Promo codes", "Developers", "Product safety recalls"]
    },
    {
      title: "Follow us",
      links: ["Blog", "Engineering Blog", "Instagram", "Facebook", "X", "LinkedIn", "Wolt Life", "YouTube"]
    }
  ];

  return (
    <footer className="w-full bg-[#141414] mt-10 text-[#F9F9F9] px-6 md:px-12 py-12 font-sans selection:bg-[#00c2e8] selection:text-black">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-8 pb-16 border-b border-white/10">
        
        {/* Brand & App Downloads */}
        <div className="lg:col-span-2 flex flex-col gap-6 mt-10">
          <span className="text-4xl font-black tracking-tight select-none">Wolt</span>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 max-w-[160px]">
            {/* App Store */}
            <a href="#" className="block border border-white/20 rounded-md p-2 bg-black hover:bg-neutral-900 transition active:scale-98">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                  <path d="M18.71,19.5C17.88,20.74 17,21.95 15.66,22c-1.31,0-1.72-.8-3.22-.8c-1.49,0-1.95,.78-3.2,.83c-1.33,.05-2.29-1.31-3.13-2.52C4.39,17.29 3.06,12.55 4.34,10.3c.64-1.12,1.79-1.83,3.05-1.85c.95-.02,1.85,.64,2.44,.64c.58,0,1.69-.8,2.83-.68c.48,.02,1.83,.19,2.7,1.47c-.07,.04-1.61,.94-1.59,2.79c.02,2.22,1.93,2.98,1.95,2.99c-.02,.05-.31,1.04-1.02,2.08M15.8,5.43c.69-.83,1.15-2,1.02-3.16c-1,.04-2.22,.67-2.94,1.51c-.64,.74-1.2,1.92-1.05,3.06c1.12,.09,2.28-.58,2.97-1.41Z"/>
                </svg>
                <div className="leading-none">
                  <span className="text-[9px] block text-neutral-400 font-medium">Download on the</span>
                  <span className="text-xs font-bold block mt-0.5">App Store</span>
                </div>
              </div>
            </a>
            {/* Google Play */}
            <a href="#" className="block border border-white/20 rounded-md p-2 bg-black hover:bg-neutral-900 transition active:scale-98">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                  <path d="M5,3.14L15.42,13.56L5,24C5,24 5.04,23.37 5.12,22.42V4.74C5.04,3.77 5,3.14 5,3.14M16.83,14.97L19.2,16.34C19.74,16.65 20.1,16.5 20.1,16.5C20.1,16.5 19.34,15.93 18.24,15.38L16.83,14.97M5.84,2.5C6.44,2.33 7.37,2.56 8.32,3.1L16.12,12.85L5.84,2.5M16.12,14.27L7.96,22.44C7.14,22.92 6.36,23.11 5.83,22.92L16.12,14.27Z"/>
                </svg>
                <div className="leading-none">
                  <span className="text-[9px] block text-neutral-400 font-medium">GET IT ON</span>
                  <span className="text-xs font-bold block mt-0.5">Google Play</span>
                </div>
              </div>
            </a>
          </div>
        </div>

        {/* Dynamic Sections Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 mt-10">
          {footerSections.map((section, idx) => (
            <div key={idx} className="flex flex-col gap-4">
              <h3 className="text-sm font-bold text-neutral-400 tracking-wide">{section.title}</h3>
              <ul className="flex flex-col gap-3">
                {section.links.map((link, linkIdx) => (
                  <li key={linkIdx}>
                    <a href="#" className="text-sm font-medium hover:text-[#00c2e8] transition duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-sm font-medium text-neutral-400">
        
        {/* Localization & Theme Controls */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-5">
          <button className="flex items-center gap-1.5 hover:text-white transition">
            <span>🌐</span> Choose country
          </button>
          <button className="flex items-center gap-1.5 hover:text-white transition">
            <span>文A</span> English
          </button>
          <button className="flex items-center gap-1.5 hover:text-white transition">
            <span>🌙</span> Theme
          </button>
          <button className="flex items-center gap-1.5 hover:text-white transition">
            <span>⚙️</span> Cookies
          </button>
        </div>

        {/* Legal & Copyright */}
        <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6 text-center">
          <a href="#" className="hover:text-white transition">Accessibility Statement</a>
          <a href="#" className="hover:text-white transition">User Terms of Service</a>
          <a href="#" className="hover:text-white transition">Privacy Statement</a>
          <span className="text-neutral-500 font-normal select-none">© Wolt 2026</span>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
 
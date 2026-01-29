import React from 'react'

export const Footer = () => {
  return (
    <footer className="bg-[#1A1A1A] text-white pt-24 pb-10 px-6 md:px-20 relative overflow-hidden">
      
      {/* Background Glow Effect - Updated to Orange */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#FF7C20]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Top Brand Name Section Removed as requested */}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Column 1: Brand Intro */}
          <div className="md:col-span-4">
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
                YASTAZ
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed max-w-xs">
              Defining the future of <span className="text-white">advertising</span> and <span className="text-white">financial</span> strategy.
            </p>
            {/* Social Links Placeholder */}
            <div className="flex gap-4 mt-8">
                {['TW', 'IG', 'LI', 'BE'].map((social) => (
                    <span key={social} className="w-10 h-10 border border-white/10 rounded-full flex items-center justify-center text-xs hover:bg-[#FF7C20] hover:border-[#FF7C20] hover:text-white transition-all cursor-pointer">
                        {social}
                    </span>
                ))}
            </div>
          </div>

          {/* Column 2: Links */}
          <div className="md:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#FF7C20] font-bold mb-8">Navigation</h4>
            <ul className="space-y-4 text-gray-400">
              {['About Us', 'Services', 'Portfolio', 'Contact'].map((item) => (
                <li key={item} className="hover:text-white transition-colors cursor-pointer flex items-center group">
                  <span className="w-0 group-hover:w-4 h-[1px] bg-[#FF7C20] mr-0 group-hover:mr-2 transition-all"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#FF7C20] font-bold mb-8">Contact info</h4>
            <div className="space-y-6 text-gray-400">
              <p className="hover:text-white transition-colors cursor-pointer block">
                <span className="block text-[10px] uppercase opacity-50 mb-1">Call us</span>
                +92 213 524 8690
              </p>
              <p className="hover:text-white transition-colors cursor-pointer block">
                <span className="block text-[10px] uppercase opacity-50 mb-1">Email us</span>
                info@yastaz.com
              </p>
            </div>
          </div>

          {/* Column 4: Location */}
          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.2em] text-[#FF7C20] font-bold mb-8">Headquarters</h4>
            <p className="text-gray-400 leading-relaxed italic">
              Plot No C-9-C, Flat no 1 (Floor 2),<br />
              Khada Market, Khayaban e Shamsheer,<br />
              Phase V, DHA, Karachi
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-gray-500">
          <p>© 2025 YASTAZ Agency. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
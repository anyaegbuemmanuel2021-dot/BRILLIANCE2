
// Brilliance Integrated Services Ltd - Main Application Controller
// Premium Corporate Frontend (Vanilla JS SPA)

// Define lucide on Window interface to prevent TypeScript errors
interface Window {
  lucide?: {
    createIcons: () => void;
  };
}

const CONTACT_INFO = {
  email: 'Brillianceintegrated37@gmail.com',
  phone: '+234 812 359 6345',
  phone2: '+234 802 810 5959',
  whatsapp: '+234 812 359 6345'
};

const SERVICES_DATA = [
  {
    id: 'service-car',
    title: 'EXECUTIVE CAR RENTALS',
    desc: 'Premium vehicles for intra and interstate movements. Luxury and security combined.',
    items: [
      'SUV: PRADO, LEXUS (2016–2024)',
      'LAND CRUISER (2018–2023)',
      'BULLET PROOF: LAND CRUISER / LEXUS (B6–B8)',
      'TOYOTA HIACE BUS (2016–2020)',
      'COASTER BUS (2015–2020)',
      'SALOON CARS (2005–2020)',
      'HILLUX (2014–2023)',
      'SIENNA CARS, ETC.'
    ],
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'service-security',
    title: 'EVENT MANAGEMENT / SECURITY',
    desc: 'Bespoke security protocols and management for corporate and private events.',
    items: [
      'Armed Mobile Security / CPO',
      'Bouncers',
      'Ushers',
      'Unarmed security'
    ],
    image: 'https://images.unsplash.com/photo-1506015391300-4802dc7bb62a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'service-escort',
    title: 'ARMED ESCORT',
    desc: 'Elite tactical support for high-profile movements and interstate travel.',
    items: [
      'Full Armed team (1 × 4x4 Hillux; 2 Mopols; 1 commander; 1 driver)',
      'Armed Policeman only'
    ],
    image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'service-airport',
    title: 'AIRPORT / IMMIGRATION SUPPORT',
    desc: 'VIP logistics for arrivals, departures, and visa processing.',
    items: [
      'Airport VIP protocol (Meet and Greet)',
      'E-Visa (Formerly known as Visa on arrival)',
      'Consultancy Services'
    ],
    image: 'https://images.unsplash.com/photo-1511119235697-6014af6ed9ca?auto=format&fit=crop&q=80&w=800'
  }
];

const PAGES_HTML = {
  home: `
    <section class="relative h-[90vh] flex items-center justify-center hero-gradient text-white">
      <div class="absolute inset-0 bg-black opacity-40"></div>
      <div class="relative z-10 max-w-7xl mx-auto px-4 text-center fade-in">
        <h1 class="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">We Pride In Your <br><span class="text-amber-500 underline decoration-amber-600/30">Satisfaction!</span></h1>
        <p class="text-xl md:text-2xl mb-12 max-w-2xl mx-auto text-slate-200 font-light leading-relaxed">Executive Logistics, Private Security, and VIP Protocol services tailored for elite comfort and safety in Nigeria.</p>
        <div class="flex flex-col sm:flex-row justify-center gap-6">
          <button class="nav-link bg-amber-600 text-white px-12 py-5 rounded-full text-lg font-bold hover:bg-amber-700 transition-all shadow-2xl shadow-amber-600/40 transform hover:-translate-y-1" data-page="booking">Book a Service</button>
          <a href="tel:${CONTACT_INFO.phone}" class="bg-white text-slate-900 px-12 py-5 rounded-full text-lg font-bold hover:bg-slate-100 transition-all transform hover:-translate-y-1 flex items-center justify-center">
            <i data-lucide="phone-call" class="w-5 h-5 mr-2 text-amber-600"></i> Call Now
          </a>
        </div>
      </div>
    </section>

    <section class="py-24 bg-white dark:bg-slate-900 transition-colors relative overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 relative z-10">
        <div class="text-center mb-20">
          <span class="text-amber-600 font-bold uppercase tracking-[0.2em] text-xs mb-4 block">Our Expertise</span>
          <h2 class="text-4xl md:text-5xl font-bold mb-6 dark:text-white">Premium Integrated Services</h2>
          <div class="w-24 h-1.5 bg-amber-600 mx-auto rounded-full"></div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          ${SERVICES_DATA.map(s => `
            <div class="bg-slate-50 dark:bg-slate-800/50 p-10 rounded-3xl card-hover border border-slate-100 dark:border-slate-700 flex flex-col items-center text-center">
              <div class="bg-amber-600/10 text-amber-600 p-5 rounded-2xl mb-8 group-hover:scale-110 transition-transform">
                <i data-lucide="shield" class="w-10 h-10"></i>
              </div>
              <h3 class="text-xl font-bold mb-4 dark:text-white">${s.title}</h3>
              <p class="text-slate-600 dark:text-slate-400 text-sm mb-8 leading-relaxed flex-grow">${s.desc}</p>
              <button class="nav-link text-amber-600 font-bold text-sm flex items-center group hover:underline" data-page="${s.id}">
                Detailed View <i data-lucide="arrow-right" class="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"></i>
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="py-24 bg-slate-50 dark:bg-slate-800/30">
      <div class="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div class="relative">
          <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=800" class="rounded-[3rem] shadow-2xl z-10 relative border-8 border-white dark:border-slate-900">
          <div class="absolute -bottom-10 -right-10 w-64 h-64 bg-amber-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        </div>
        <div>
          <h2 class="text-4xl font-bold mb-8 dark:text-white leading-tight">Why Choose <br><span class="text-amber-600">Brilliance Integrated?</span></h2>
          <div class="space-y-8">
            <div class="flex items-start">
              <div class="bg-amber-600 text-white p-3 rounded-xl mr-5"><i data-lucide="check-circle" class="w-6 h-6"></i></div>
              <div>
                <h4 class="text-xl font-bold mb-2 dark:text-white">Uncompromising Security</h4>
                <p class="text-slate-600 dark:text-slate-400">Our personnel are top-tier trained professionals including ex-service members and elite bouncers.</p>
              </div>
            </div>
            <div class="flex items-start">
              <div class="bg-amber-600 text-white p-3 rounded-xl mr-5"><i data-lucide="zap" class="w-6 h-6"></i></div>
              <div>
                <h4 class="text-xl font-bold mb-2 dark:text-white">Rapid Response</h4>
                <p class="text-slate-600 dark:text-slate-400">Time is luxury. We provide lightning-fast logistics and prompt support at all times.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  about: `
    <div class="bg-slate-900 text-white py-32 text-center relative overflow-hidden">
      <div class="absolute inset-0 bg-amber-600/10 mix-blend-overlay"></div>
      <div class="relative z-10 max-w-4xl mx-auto px-4">
        <h1 class="text-5xl md:text-6xl font-bold mb-6">Our Legacy</h1>
        <p class="text-amber-500 font-bold tracking-widest uppercase mb-8">Professional Excellence & Integrity</p>
        <p class="text-slate-400 text-xl font-light leading-relaxed">Brilliance Integrated Services Ltd is a Nigerian-based premium logistics and security firm dedicated to providing seamless movement and safety for our clients.</p>
      </div>
    </div>
    <div class="max-w-7xl mx-auto px-4 py-32">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-24 items-center mb-32">
        <div>
          <h2 class="text-3xl font-bold mb-8 dark:text-white">The Brilliance Philosophy</h2>
          <p class="text-slate-600 dark:text-slate-400 leading-relaxed text-lg mb-8">
            Founded on the pillars of trust and efficiency, we understand that our clients require more than just transport; they require peace of mind. Our mission is to integrate top-tier security with luxury logistics.
          </p>
          <div class="grid grid-cols-2 gap-6">
            <div class="p-6 bg-slate-100 dark:bg-slate-800 rounded-3xl">
              <h5 class="font-bold text-amber-600 text-3xl mb-1">100%</h5>
              <p class="text-xs font-bold uppercase tracking-tight opacity-70">Client Safety</p>
            </div>
            <div class="p-6 bg-slate-100 dark:bg-slate-800 rounded-3xl">
              <h5 class="font-bold text-amber-600 text-3xl mb-1">24/7</h5>
              <p class="text-xs font-bold uppercase tracking-tight opacity-70">Support Ready</p>
            </div>
          </div>
        </div>
        <div class="relative">
          <img src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=1000" class="rounded-[4rem] shadow-2xl">
          <div class="absolute -top-10 -left-10 bg-amber-600 text-white p-12 rounded-full hidden md:block">
            <i data-lucide="shield-check" class="w-16 h-16"></i>
          </div>
        </div>
      </div>
    </div>
  `,
  services: `
    <div class="bg-slate-50 dark:bg-slate-800/20 py-32">
      <div class="max-w-7xl mx-auto px-4">
        <h1 class="text-5xl font-bold mb-16 text-center dark:text-white">Our Integrated <span class="text-amber-600">Services</span></h1>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          ${SERVICES_DATA.map(s => `
            <div class="bg-white dark:bg-slate-900 rounded-[3rem] overflow-hidden shadow-xl border border-slate-100 dark:border-slate-700 flex flex-col md:flex-row h-full group">
              <div class="md:w-64 h-64 md:h-auto overflow-hidden">
                <img src="${s.image}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
              </div>
              <div class="p-10 flex flex-col justify-between flex-1">
                <div>
                  <h3 class="text-2xl font-bold mb-4 dark:text-white tracking-tight">${s.title}</h3>
                  <p class="text-slate-600 dark:text-slate-400 text-sm mb-8 leading-relaxed">${s.desc}</p>
                </div>
                <button class="nav-link w-full bg-amber-600 text-white py-4 rounded-2xl font-bold hover:bg-amber-700 transition-colors shadow-lg shadow-amber-600/20" data-page="${s.id}">Detailed Catalog</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `,
  booking: `
    <div class="max-w-4xl mx-auto px-4 py-32">
      <div class="text-center mb-16">
        <h1 class="text-5xl font-bold mb-6 dark:text-white tracking-tight">Reserve a Service</h1>
        <p class="text-slate-600 dark:text-slate-400 text-lg">Your elite journey begins here. Fill in the secure form below.</p>
      </div>
      <form id="booking-form" class="bg-white dark:bg-slate-900 p-12 rounded-[3rem] shadow-2xl space-y-8 border border-slate-100 dark:border-slate-800">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="space-y-2">
            <label class="text-xs font-bold uppercase tracking-widest text-slate-500 ml-2">Full Name</label>
            <input required type="text" placeholder="e.g. John Doe" class="w-full px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white outline-none focus:ring-4 focus:ring-amber-500/20 transition-all">
          </div>
          <div class="space-y-2">
            <label class="text-xs font-bold uppercase tracking-widest text-slate-500 ml-2">Email Address</label>
            <input required type="email" placeholder="john@example.com" class="w-full px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white outline-none focus:ring-4 focus:ring-amber-500/20 transition-all">
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="space-y-2">
            <label class="text-xs font-bold uppercase tracking-widest text-slate-500 ml-2">Phone Number</label>
            <input required type="tel" placeholder="+234 ..." class="w-full px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white outline-none focus:ring-4 focus:ring-amber-500/20 transition-all">
          </div>
          <div class="space-y-2">
            <label class="text-xs font-bold uppercase tracking-widest text-slate-500 ml-2">Service Selection</label>
            <select required class="w-full px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white outline-none focus:ring-4 focus:ring-amber-500/20 transition-all appearance-none">
              <option value="">Select a Premium Service</option>
              ${SERVICES_DATA.map(s => `<option value="${s.id}">${s.title}</option>`).join('')}
            </select>
          </div>
        </div>
        <div class="space-y-2">
          <label class="text-xs font-bold uppercase tracking-widest text-slate-500 ml-2">Additional Instructions</label>
          <textarea rows="4" placeholder="Flight details, specific vehicle requests, or special security requirements..." class="w-full px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white outline-none focus:ring-4 focus:ring-amber-500/20 transition-all"></textarea>
        </div>
        <button type="submit" class="w-full bg-amber-600 text-white py-5 rounded-2xl font-bold text-xl hover:bg-amber-700 shadow-xl shadow-amber-600/30 transform transition-all active:scale-95">Complete Reservation</button>
      </form>
    </div>
  `,
  contact: `
    <div class="max-w-7xl mx-auto px-4 py-32 grid grid-cols-1 lg:grid-cols-2 gap-24">
      <div class="fade-in">
        <h1 class="text-5xl font-bold mb-10 dark:text-white tracking-tight">Connect with <br><span class="text-amber-600">Our Protocol Team</span></h1>
        <p class="text-slate-600 dark:text-slate-400 text-lg mb-16 leading-relaxed">Reach out for immediate assistance, corporate contract negotiations, or bespoke logistics planning.</p>
        <div class="space-y-10">
          <div class="flex items-center group">
            <div class="bg-amber-600/10 p-5 rounded-3xl text-amber-600 mr-8 group-hover:bg-amber-600 group-hover:text-white transition-all"><i data-lucide="phone" class="w-8 h-8"></i></div>
            <div>
              <p class="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Direct Line</p>
              <p class="text-2xl font-bold dark:text-white">${CONTACT_INFO.phone}</p>
              <p class="text-lg text-slate-500">${CONTACT_INFO.phone2}</p>
            </div>
          </div>
          <div class="flex items-center group">
            <div class="bg-amber-600/10 p-5 rounded-3xl text-amber-600 mr-8 group-hover:bg-amber-600 group-hover:text-white transition-all"><i data-lucide="mail" class="w-8 h-8"></i></div>
            <div>
              <p class="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">Electronic Mail</p>
              <p class="text-2xl font-bold dark:text-white">${CONTACT_INFO.email}</p>
            </div>
          </div>
          <a href="https://wa.me/2348123596345" target="_blank" class="flex items-center group">
            <div class="bg-green-500/10 p-5 rounded-3xl text-green-500 mr-8 group-hover:bg-green-500 group-hover:text-white transition-all"><i data-lucide="message-circle" class="w-8 h-8"></i></div>
            <div>
              <p class="text-xs text-slate-500 font-bold uppercase tracking-widest mb-1">WhatsApp Chat</p>
              <p class="text-2xl font-bold dark:text-white">Start Conversation</p>
            </div>
          </a>
        </div>
      </div>
      <form id="contact-form" class="bg-white dark:bg-slate-900 p-12 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800 space-y-8">
        <input required type="text" placeholder="Your Name" class="w-full px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white outline-none focus:ring-4 focus:ring-amber-500/20 transition-all">
        <input required type="email" placeholder="Email Address" class="w-full px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white outline-none focus:ring-4 focus:ring-amber-500/20 transition-all">
        <textarea required rows="6" placeholder="How can we assist you today?" class="w-full px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white outline-none focus:ring-4 focus:ring-amber-500/20 transition-all"></textarea>
        <button type="submit" class="w-full bg-slate-900 dark:bg-slate-700 text-white py-5 rounded-2xl font-bold text-xl hover:bg-amber-600 transition-all active:scale-95 shadow-xl">Submit Inquiry</button>
      </form>
    </div>
  `,
  gallery: `
    <div class="max-w-7xl mx-auto px-4 py-32 text-center">
      <h1 class="text-5xl font-bold mb-6 dark:text-white tracking-tight">Our Fleet & <span class="text-amber-600">Operations</span></h1>
      <p class="text-slate-600 dark:text-slate-400 mb-16 text-lg">A visual showcase of our premium assets and professional security deployment.</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        ${[1,2,3,4,5,6,7,8].map(i => `
          <div class="gallery-item h-80 rounded-[2.5rem] overflow-hidden cursor-pointer shadow-lg group relative border-4 border-white dark:border-slate-800">
            <img src="https://images.unsplash.com/photo-${['1549317661-bd32c8ce0db2', '1503376780353-7e6692767b70', '1533473359331-0135ef1b58bf', '1541899481282-d53bffe3c35d', '1511119235697-6014af6ed9ca', '1551836022-d5d88e9218df', '1621932953986-15fcf084da0f', '1506015391300-4802dc7bb62a'][i-1]}?auto=format&fit=crop&q=80&w=600" class="w-full h-full object-cover">
            <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
              <i data-lucide="maximize" class="text-white w-12 h-12"></i>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `,
  faq: `
    <div class="max-w-4xl mx-auto px-4 py-32">
      <h1 class="text-5xl font-bold mb-16 text-center dark:text-white tracking-tight">Service <span class="text-amber-600">Protocol FAQs</span></h1>
      <div class="space-y-6">
        ${[
          { q: "How do I book a car?", a: "Bookings can be made directly via our online form, WhatsApp, or through a call to our 24/7 hotline. We typically confirm availability within 15-30 minutes." },
          { q: "Do you provide interstate armed escort?", a: "Yes, we specialize in high-security interstate movement across Nigeria, providing full MOPOL teams (1x4x4 Hillux, 2 Mopols, 1 Commander) to ensure safe passage." },
          { q: "Do you offer bulletproof vehicles?", a: "Absolutely. We offer B6 and B8 rated armored Land Cruisers and Lexus LX570s for clients requiring maximum ballistics protection." },
          { q: "How does airport protocol work?", a: "Our VIP Meet and Greet team meets you at the bridge/arrival gate, handles your luggage, expedites immigration through VIP channels, and escorts you to your awaiting executive vehicle." }
        ].map((f, i) => `
          <div class="faq-item bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm transition-shadow hover:shadow-md">
            <button class="w-full flex items-center justify-between p-8 text-left faq-trigger" data-index="${i}">
              <span class="font-bold text-xl dark:text-white leading-tight">${f.q}</span>
              <div class="bg-amber-600/10 text-amber-600 p-2 rounded-full transform transition-transform duration-300">
                <i data-lucide="chevron-down" class="w-6 h-6"></i>
              </div>
            </button>
            <div class="faq-answer px-8 pb-8 text-slate-600 dark:text-slate-400 hidden animate-in slide-in-from-top-2">
              <p class="text-lg leading-relaxed">${f.a}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `
};

function renderServiceDetailHTML(serviceId: string) {
  const s = SERVICES_DATA.find(x => x.id === serviceId);
  if (!s) return PAGES_HTML.services;
  return `
    <div class="bg-slate-900 text-white py-32 text-center relative overflow-hidden">
       <div class="absolute inset-0 bg-amber-600/10 opacity-30"></div>
       <div class="relative z-10 px-4">
        <h1 class="text-5xl md:text-6xl font-bold mb-8 tracking-tighter">${s.title}</h1>
        <p class="text-slate-400 text-xl max-w-2xl mx-auto font-light leading-relaxed">${s.desc}</p>
      </div>
    </div>
    <div class="max-w-5xl mx-auto px-4 py-24">
      <div class="bg-white dark:bg-slate-900 rounded-[4rem] shadow-2xl p-12 md:p-20 border border-slate-100 dark:border-slate-800 relative">
        <div class="absolute -top-12 right-20 bg-amber-600 text-white p-6 rounded-[2rem] shadow-2xl hidden md:block">
           <i data-lucide="package-check" class="w-12 h-12"></i>
        </div>
        <h2 class="text-3xl font-bold mb-12 dark:text-white">Service Inventory:</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          ${s.items.map(item => `
            <div class="flex items-center p-6 bg-slate-50 dark:bg-slate-800 rounded-3xl border border-transparent hover:border-amber-600/30 transition-colors">
              <i data-lucide="check-circle-2" class="text-amber-600 mr-5 w-6 h-6 flex-shrink-0"></i>
              <span class="text-base font-bold dark:text-slate-200 tracking-tight">${item}</span>
            </div>
          `).join('')}
        </div>
        <div class="flex flex-col sm:flex-row gap-6">
          <button class="nav-link flex-1 bg-amber-600 text-white py-5 rounded-2xl font-bold text-xl hover:bg-amber-700 shadow-2xl shadow-amber-600/30 transform transition-all active:scale-95 text-center" data-page="booking">Book This Service</button>
          <a href="https://wa.me/2348123596345" target="_blank" class="flex-1 bg-green-600 text-white py-5 rounded-2xl font-bold text-xl hover:bg-green-700 shadow-2xl shadow-green-600/30 flex items-center justify-center transform transition-all active:scale-95">
            <i data-lucide="message-square" class="w-6 h-6 mr-3"></i> Chat Protocol
          </a>
        </div>
      </div>
    </div>
  `;
}

// Main Application Controller Object
const BrillianceApp = {
  currentPage: 'home',
  isDark: localStorage.getItem('theme') === 'dark',

  init() {
    this.applyTheme();
    this.renderPage();
    this.setupGlobalListeners();
    this.setupScrollBehavior();
  },

  applyTheme() {
    const sun = document.getElementById('sun-icon');
    const moon = document.getElementById('moon-icon');
    if (this.isDark) {
      document.documentElement.classList.add('dark');
      if (sun) sun.classList.remove('hidden');
      if (moon) moon.classList.add('hidden');
    } else {
      document.documentElement.classList.remove('dark');
      if (sun) sun.classList.add('hidden');
      if (moon) moon.classList.remove('hidden');
    }
    localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
  },

  renderPage() {
    const main = document.getElementById('main-content');
    if (!main) return;
    
    let html = PAGES_HTML[this.currentPage as keyof typeof PAGES_HTML];
    if (this.currentPage.startsWith('service-')) {
      html = renderServiceDetailHTML(this.currentPage);
    }
    
    main.innerHTML = html || PAGES_HTML.home;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Create icons after DOM update
    // Fix: cast window to any to access the dynamically loaded lucide library
    if ((window as any).lucide) {
      (window as any).lucide.createIcons();
    }
    
    this.rebindPageForms();
    this.closeMobileMenu();
    this.updateActiveNav();
  },

  setupGlobalListeners() {
    // Nav Click Handling
    document.addEventListener('click', (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const link = target.closest('.nav-link') as HTMLElement;
      if (link) {
        const page = link.getAttribute('data-page');
        if (page) {
          this.currentPage = page;
          this.renderPage();
        }
      }

      // Gallery Modal Logic
      const galleryItem = target.closest('.gallery-item') as HTMLElement;
      if (galleryItem) {
        const img = galleryItem.querySelector('img');
        if (img) {
          const lightbox = document.getElementById('lightbox');
          const lightboxImg = document.getElementById('lightbox-img') as HTMLImageElement;
          if (lightboxImg) lightboxImg.src = img.src;
          if (lightbox) {
            lightbox.classList.remove('hidden');
            lightbox.classList.add('flex');
            setTimeout(() => {
              lightboxImg.classList.remove('scale-95');
              lightboxImg.classList.add('scale-100');
            }, 50);
          }
        }
      }

      // FAQ Accordion Logic
      const faqTrigger = target.closest('.faq-trigger') as HTMLElement;
      if (faqTrigger) {
        const answer = faqTrigger.nextElementSibling as HTMLElement;
        const icon = faqTrigger.querySelector('div');
        if (answer) {
          const isOpen = !answer.classList.contains('hidden');
          // Close others? (Optional)
          if (isOpen) {
            answer.classList.add('hidden');
            if (icon) icon.classList.remove('rotate-180');
          } else {
            answer.classList.remove('hidden');
            if (icon) icon.classList.add('rotate-180');
          }
        }
      }
    });

    // Theme Toggle Listeners
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) themeBtn.onclick = () => { this.isDark = !this.isDark; this.applyTheme(); };
    
    const mobileThemeBtn = document.getElementById('mobile-theme-toggle');
    if (mobileThemeBtn) mobileThemeBtn.onclick = () => { this.isDark = !this.isDark; this.applyTheme(); };
    
    // Mobile Menu Toggle
    const menuBtn = document.getElementById('mobile-menu-toggle');
    if (menuBtn) menuBtn.onclick = () => {
      const menu = document.getElementById('mobile-menu');
      const menuIcon = document.getElementById('menu-icon');
      const closeIcon = document.getElementById('close-icon');
      if (menu) {
        const isHidden = menu.classList.contains('hidden');
        menu.classList.toggle('hidden');
        if (menuIcon) menuIcon.classList.toggle('hidden', isHidden);
        if (closeIcon) closeIcon.classList.toggle('hidden', !isHidden);
      }
    };

    // Close Lightbox
    const closeLbBtn = document.getElementById('close-lightbox');
    if (closeLbBtn) closeLbBtn.onclick = () => {
      const lightbox = document.getElementById('lightbox');
      const lightboxImg = document.getElementById('lightbox-img');
      if (lightbox) {
        if (lightboxImg) {
          lightboxImg.classList.add('scale-95');
          lightboxImg.classList.remove('scale-100');
        }
        setTimeout(() => {
          lightbox.classList.add('hidden');
          lightbox.classList.remove('flex');
        }, 200);
      }
    };

    // Back to Top
    const bttBtn = document.getElementById('back-to-top');
    if (bttBtn) bttBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  rebindPageForms() {
    const bookingForm = document.getElementById('booking-form') as HTMLFormElement;
    if (bookingForm) {
      bookingForm.onsubmit = (e) => {
        e.preventDefault();
        this.showToast('Reservation Submitted! Our team will contact you shortly.');
        bookingForm.reset();
      };
    }
    
    const contactForm = document.getElementById('contact-form') as HTMLFormElement;
    if (contactForm) {
      contactForm.onsubmit = (e) => {
        e.preventDefault();
        this.showToast('Message Received! Thank you for contacting Brilliance.');
        contactForm.reset();
      };
    }
  },

  setupScrollBehavior() {
    window.addEventListener('scroll', () => {
      const btt = document.getElementById('back-to-top');
      if (btt) {
        if (window.scrollY > 500) {
          btt.classList.remove('scale-0', 'opacity-0', 'translate-y-4');
          btt.classList.add('scale-100', 'opacity-100', 'translate-y-0');
        } else {
          btt.classList.add('scale-0', 'opacity-0', 'translate-y-4');
          btt.classList.remove('scale-100', 'opacity-100', 'translate-y-0');
        }
      }
      
      const nav = document.getElementById('navbar');
      if (nav) {
        if (window.scrollY > 50) {
          nav.classList.add('h-16', 'shadow-lg');
          nav.classList.remove('h-20');
        } else {
          nav.classList.add('h-20');
          nav.classList.remove('h-16', 'shadow-lg');
        }
      }
    });
  },

  closeMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const closeIcon = document.getElementById('close-icon');
    if (menu) menu.classList.add('hidden');
    if (menuIcon) menuIcon.classList.remove('hidden');
    if (closeIcon) closeIcon.classList.add('hidden');
  },

  updateActiveNav() {
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
      const page = link.getAttribute('data-page');
      if (page === this.currentPage) {
        link.classList.add('text-amber-600', 'font-bold');
      } else {
        link.classList.remove('text-amber-600', 'font-bold');
      }
    });
  },

  showToast(msg: string) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;
    
    toastMsg.innerText = msg;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('show', 'translate-y-0'), 50);
    
    setTimeout(() => {
      toast.classList.remove('show', 'translate-y-0');
      setTimeout(() => toast.classList.add('hidden'), 500);
    }, 4000);
  }
};

// Start the App
BrillianceApp.init();

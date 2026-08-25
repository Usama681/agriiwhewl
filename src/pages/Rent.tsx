import { Filter, Star, MapPin, Settings, Droplets } from 'lucide-react';
import { motion } from 'motion/react';

const LISTINGS = [
  {
    id: 'TR-8042',
    name: "AgriPro 8400 Series",
    type: "Tractor",
    location: "Omaha, NE (12 miles)",
    specs: "350 HP, 4WD",
    specIcon: <Settings size={16} />,
    priceDay: 450,
    priceWeek: "2,800",
    rating: 4.9,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAd7SNJ9vh3hIh0rfJZ2G88elHEb1YwS2sWkXoJAJNJUNan-jf0wA0jySuLpFFymwJ0OaqA_vTQNbPd6E9DHCn4EMD_PMnNJRMaEdQCTwpGkOexm4weFhbY3BzBolZj2hNjduPD4MtWrs3XmP-FT73u0GdVa0QzF3bBrCAoRZPPTKsbN0YIhXia4yWZLq7yg5wmAF75Vh4BuNqKcbcROowVFpknDdBAtCCOFJpZgeWSnrDfa5cMy_6p"
  },
  {
    id: 'HV-2100',
    name: "HarvestMaster X9",
    type: "Harvester",
    location: "Lincoln, NE (45 miles)",
    specs: "Header included",
    specIcon: <Filter size={16} />,
    priceDay: 1200,
    priceWeek: "7,500",
    rating: 4.7,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGthNzQxiLbdEL5Zub-H0Ts5PBF8T-5vCfkgWqxH7OjtTYgN_QUuF0mezqW4j_voaB83zQFmAKEcMyqYuKenPXuAs5tzAqKb3qG9wQul7GzUFNhnjBqDb0y2k0yoSUn7aQWtWOyDnfcuPTvyRCuswwPYNiRaNF_A6FLkFAN2mUjHbZMCqHyP-YH7TWNCfUq3uvDkRLdBE1WLnNUwZMUOLMEgx_DqikLL2OxLuwiQu9KSv-wvd2ZXr-"
  },
  {
    id: 'IR-4422',
    name: "AquaFlow Pivot System",
    type: "Irrigation",
    location: "Des Moines, IA (80 miles)",
    specs: "1200ft, Smart Control",
    specIcon: <Droplets size={16} />,
    priceDay: 200,
    priceWeek: "1,100",
    rating: 4.8,
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBWohgKmGeBhihSZ7frG4RmZ-fS8apotMtaIKX066iBOLVIk7bcNZ6vMhkwKnQgTcUXLvOIXBSFf4LSL_PvG7-LtG_C4aGlttBrknPkgPH-pEwfiXni8i335tvyg4yysRZXPM2MtMTjdU5WEYcXohtQJAkshpkXdeIDthjtj-EzpeebKMXEHrnXd7qwr8yusQQOov0gLgfixQi9iLDRg6YHVd-NI-2Ik12BF3mB0M0uamgsQFYqbBRd"
  }
];

export default function Rent() {
  return (
    <div className="flex-1 flex flex-col md:flex-row max-w-[1280px] mx-auto w-full px-4 md:px-10 py-8 gap-8 mt-16">
      
      {/* Sidebar Filters */}
      <aside className="w-full md:w-72 bg-surface-container-lowest rounded-xl p-4 border border-outline-variant shadow-sm h-fit sticky top-24 hidden md:block">
        <div className="flex items-center justify-between mb-4 border-b border-outline-variant pb-2">
          <h2 className="font-headline text-xl text-on-surface font-semibold">Filters</h2>
          <button className="font-label text-sm text-primary hover:underline">Reset</button>
        </div>
        
        <div className="mb-6">
          <h3 className="font-label text-xs text-on-surface-variant mb-2 uppercase tracking-wider">Category</h3>
          <div className="space-y-2 font-body text-sm text-on-surface">
            {['Tractors', 'Harvesters', 'Plows', 'Irrigation', 'Seeding'].map((cat, i) => (
              <label key={cat} className="flex items-center space-x-2 cursor-pointer group">
                <input type="checkbox" defaultChecked={i === 0} className="rounded text-primary focus:ring-primary border-outline-variant w-4 h-4" />
                <span className="group-hover:text-primary transition-colors">{cat}</span>
              </label>
            ))}
          </div>
        </div>
        
        <div className="mb-6 border-t border-outline-variant pt-4">
          <h3 className="font-label text-xs text-on-surface-variant mb-2 uppercase tracking-wider">Price Range (Daily)</h3>
          <input type="range" min="50" max="1000" defaultValue="500" className="w-full h-2 bg-surface-variant rounded-lg appearance-none cursor-pointer accent-primary" />
          <div className="flex justify-between font-body text-sm text-on-surface-variant mt-1">
            <span>$50</span>
            <span>$1,000+</span>
          </div>
        </div>

        <div className="mb-6 border-t border-outline-variant pt-4">
          <h3 className="font-label text-xs text-on-surface-variant mb-2 uppercase tracking-wider">Location Radius</h3>
          <select className="w-full p-2 border border-outline-variant rounded-lg font-body text-sm text-on-surface bg-surface-container-lowest focus:ring-2 focus:ring-primary focus:outline-none">
            <option>Within 25 miles</option>
            <option>Within 50 miles</option>
            <option>Within 100 miles</option>
            <option>Anywhere</option>
          </select>
        </div>

        <button className="w-full bg-primary-container text-on-primary-container font-label text-sm py-2 rounded-lg hover:bg-primary hover:text-on-primary transition-colors shadow-sm">
          Apply Filters
        </button>
      </aside>

      {/* Results Grid */}
      <section className="flex-1 flex flex-col">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 bg-surface-container-lowest p-4 rounded-xl border border-outline-variant shadow-sm">
          <div className="mb-2 sm:mb-0">
            <h1 className="font-headline text-2xl font-bold text-on-surface">Available Machinery</h1>
            <p className="font-body text-sm text-on-surface-variant">Showing 24 results for "Tractors" near you</p>
          </div>
          <div className="flex items-center space-x-4">
            <button className="md:hidden flex items-center space-x-1 border border-outline-variant rounded-lg px-2 py-1 text-on-surface font-body text-sm hover:bg-surface-container-low">
              <Filter size={16} /> <span>Filters</span>
            </button>
            <select className="p-2 border border-outline-variant rounded-lg font-body text-sm text-on-surface bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary">
              <option>Sort by: Recommended</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LISTINGS.map((item, index) => (
            <motion.article 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              key={item.id} 
              className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col relative group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-primary z-10 hidden group-hover:block transition-all"></div>
              <div className="relative h-48 bg-surface-variant overflow-hidden">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <div className="absolute top-2 right-2 bg-surface-container-lowest text-on-surface font-label text-xs px-2 py-1 rounded-full shadow-sm flex items-center space-x-1 opacity-90">
                  <Star size={14} className="text-yellow-500 fill-current" />
                  <span>{item.rating}</span>
                </div>
                {item.id && (
                  <div className="absolute bottom-2 left-2 bg-surface-container-lowest/80 backdrop-blur-sm text-on-surface font-label text-xs px-2 py-1 rounded-lg border border-outline-variant/50">
                    ID: {item.id}
                  </div>
                )}
              </div>
              <div className="p-4 flex flex-col flex-1">
                <h3 className="font-headline text-lg font-semibold text-on-surface leading-tight mb-3">{item.name}</h3>
                <div className="font-body text-sm text-on-surface-variant mb-4 space-y-1.5">
                  <div className="flex items-center space-x-2">
                    <MapPin size={16} />
                    <span>{item.location}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    {item.specIcon}
                    <span>{item.specs}</span>
                  </div>
                </div>
                <div className="mt-auto flex items-end justify-between border-t border-outline-variant pt-3">
                  <div>
                    <div className="font-headline text-xl text-primary font-bold">${item.priceDay}<span className="font-body text-sm text-on-surface-variant font-normal">/day</span></div>
                    <div className="font-body text-xs text-on-surface-variant">${item.priceWeek}/week</div>
                  </div>
                  <button className="bg-primary-container text-on-primary-container font-label text-sm px-4 py-2 rounded-lg hover:bg-primary hover:text-on-primary transition-colors shadow-sm focus:ring-2 focus:ring-offset-2 focus:ring-primary">
                    Rent Now
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
}

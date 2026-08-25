import { Search, MapPin, CheckCircle, ShieldCheck, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const MACHINES = [
  {
    id: 1,
    name: "John Deere 6155M",
    location: "Iowa City, IA (12 mi)",
    price: 450,
    rating: 4.9,
    status: "Available Now",
    statusColor: "bg-secondary-container text-on-secondary-container",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZRITSzVGcEudIPoKottCWE5ymUAjhf2mbdUwAUx3p9BtJi9fnpZDwSrhSYPYDPCd2dU49R1nW2DBU9FCpkintlwGWy7KOwz0xc9RL33GD6YoRYsEwFo63HESkSLRj3Ni2QLDLiw_aGMF-avQDuDdmu_MM6TGA07XtRmECchTe-fno6g3vgPr6Jke_kJKOubv6DCdFmLarvPRoTkWH35B-nXuw0Vd7N_Ho0FQUBEzGSRZEKBaLFvl4"
  },
  {
    id: 2,
    name: "Case IH Axial-Flow",
    location: "Cedar Rapids, IA (25 mi)",
    price: 850,
    rating: 4.7,
    status: "Booked till 15th",
    statusColor: "bg-error-container text-on-error-container",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCJzQT-jAp9ro5wraMfjeut4NxBmbyxPDCaR8PaG51IH_57yxLQYjZXZPiaMfwh0PLXu5CrZuSGKJIxaVlFwxSL4pZLB4JtP95xNkZOWWdr_ySHQ6oEwy2oYNlY5PjOQ5q6KPD2GqFFYfbGg3PqoXG_8r1GNzBFwVbuwVuamEVHYJD7q6UQ4r9DzdN5BF_gExKWbxNReM3A59MSAWv1iihiKVHzEAYp0NsOMDa79IjyzoFeD771vybv"
  },
  {
    id: 3,
    name: "Kuhn Multi-Master Plow",
    location: "Des Moines, IA (40 mi)",
    price: 150,
    rating: 4.8,
    status: "Available Now",
    featured: true,
    statusColor: "bg-secondary-container text-on-secondary-container",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRsmHqs-nwf04LXervrv79dtzq-ndKeg30gfOTd739M7D7buzy--t1Yr4drBjdGQWugEg6pDjNK2q24QYqAbbqLyKMqQBbtx_tvR6KS6PWEmu4zpyRiew0l3ZKjZ8dzFVDRyKhAGucs3JhT1s9uYVnuH6X9byX_laqk-9szobBaFQu8Fza9dbS0zGMQwJEK9GE8aShtM8sm9qe6w9-nPifgafsX9zZ3zC9y0I8kFUGK43oit5Hmp3C"
  },
  {
    id: 4,
    name: "Hagie STS12 Sprayer",
    location: "Ames, IA (15 mi)",
    price: 600,
    rating: 4.8,
    status: "Available Now",
    statusColor: "bg-secondary-container text-on-secondary-container",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBJdcBwIomUhXfx2HHLJUJDaJEZyRb_PD5cihIsyERTEoDxQTMH3Jxx_iwY_Byntl4gXP7XbBIcq8WbcyFZKXSPY7OUeKOz_p6lvxDULCT8aUhnFxP6YDExzGlFtOHDNmCZL6MNYrgbp30UttNzcbZ9ggJD-3xn94YgSnPjgnmmQ_PGHgH9LvtuXQyMrijSea7sAZKw5fSkVN6rnQv1iUr0MihBxMRx1Sm1kVq9vPiynnZyT7AJ2wfg"
  }
];

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden bg-on-tertiary-container pt-24 pb-24 md:pt-32 md:pb-40 px-4">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at top right, var(--color-primary-container) 0%, transparent 40%), radial-gradient(circle at bottom left, var(--color-surface-tint) 0%, transparent 40%)' }}></div>
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-[1280px] mx-auto relative z-10 flex flex-col items-center text-center"
        >
          <motion.h1 variants={itemVariants} className="font-display text-4xl md:text-5xl text-on-surface mb-6 max-w-3xl leading-tight font-bold">
            Modernizing Agriculture, <br className="hidden md:block"/> <span className="text-primary">One Wheel at a Time</span>
          </motion.h1>
          <motion.p variants={itemVariants} className="font-body text-lg text-on-surface-variant mb-10 max-w-2xl">
            The leading platform for renting, buying, and selling high-quality agricultural machinery. Access the tools you need, exactly when you need them.
          </motion.p>

          {/* Search Bar */}
          <motion.div variants={itemVariants} className="w-full max-w-2xl bg-surface rounded-full shadow-md border border-outline-variant p-2 flex flex-col sm:flex-row gap-2">
            <div className="flex-1 flex items-center bg-surface-container-lowest rounded-full px-4 py-2 border-r border-outline-variant/30">
              <Search className="text-outline mr-2" size={20} />
              <input type="text" placeholder="Search for tractors, harvesters..." className="w-full bg-transparent border-none focus:outline-none text-on-surface font-body text-base" />
            </div>
            <div className="flex-1 flex items-center bg-surface-container-lowest rounded-full px-4 py-2">
              <MapPin className="text-outline mr-2" size={20} />
              <input type="text" placeholder="Location..." className="w-full bg-transparent border-none focus:outline-none text-on-surface font-body text-base" />
            </div>
            <Link to="/rent" className="bg-primary text-on-primary rounded-full px-6 py-2 font-label text-sm hover:bg-primary-container hover:scale-105 transition-all flex items-center justify-center shadow-sm whitespace-nowrap">
              Find Now
            </Link>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-8 flex flex-wrap justify-center gap-4 font-body text-sm text-outline">
            Popular: 
            <span className="hover:text-primary cursor-pointer border-b border-dashed border-outline hover:border-primary">John Deere Tractors</span>
            <span className="hover:text-primary cursor-pointer border-b border-dashed border-outline hover:border-primary">Combine Harvesters</span>
            <span className="hover:text-primary cursor-pointer border-b border-dashed border-outline hover:border-primary">Irrigation Systems</span>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8, x: 100 }}
          animate={{ opacity: 0.4, scale: 1, x: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          className="hidden lg:block absolute bottom-0 right-0 translate-y-1/4 translate-x-1/4 mix-blend-multiply pointer-events-none"
        >
          <motion.div 
            animate={{ y: [0, -15, 0] }} 
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
            className="w-[500px] h-[500px] bg-contain bg-no-repeat bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDlO7B068rSMwYrYlz-Vad3i2oAGLUnHT3Q9UWyNEsnOEsy9t87ttVcAKws_ojp3GzHUv6DnFc45dqYbSiu6_yPgdLDfNlI-gUYzqgbCaPkKIXkdbLVSdYHqjXyARM9xxmW_UrvqWS-I-pEbgQBpEMtQse7JaEGI0jNgjOS7VX_bROlAyYAS6A_EwkvIYaZFfGX9nhkctSDcYKsAEJGhG2dWWR-wadGzszCL9H2do9ySCMN17hHIPbX')" }}
          ></motion.div>
        </motion.div>
      </section>

      {/* Bento Grid */}
      <section className="py-20 bg-surface max-w-[1280px] mx-auto px-4 relative z-20 -mt-12">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl text-on-surface mb-2 font-bold">Why Choose AgriWheel?</h2>
          <p className="font-body text-base text-on-surface-variant max-w-2xl mx-auto">A comprehensive ecosystem designed to streamline your agricultural operations.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }} className="md:col-span-2 bg-surface-container-low rounded-xl p-8 flex flex-col justify-between border border-outline-variant transition-all">
            <div className="mb-8">
              <span className="inline-flex p-3 bg-primary text-on-primary rounded-lg mb-4 shadow-sm">
                <CheckCircle size={24} />
              </span>
              <h3 className="font-headline text-2xl text-on-surface mb-2 font-bold">Flexible Machinery Rental</h3>
              <p className="font-body text-base text-on-surface-variant max-w-md">Access a vast network of verified machinery. Rent for a day, a week, or an entire season with transparent pricing and insurance included.</p>
            </div>
            <Link to="/rent" className="font-label text-primary hover:text-primary-container transition-colors inline-flex items-center">
              Explore Rentals &rarr;
            </Link>
          </motion.div>
          
          <motion.div whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }} className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-sm flex flex-col transition-all">
            <span className="inline-flex p-2 bg-surface-variant text-primary rounded-lg w-fit mb-4">
              <MapPin size={20} />
            </span>
            <h3 className="font-headline text-lg text-on-surface mb-1 font-bold">Find Nearby</h3>
            <p className="font-body text-sm text-on-surface-variant mb-4">Locate equipment in your immediate vicinity to reduce transport costs.</p>
            <div className="mt-auto h-32 rounded-lg bg-cover bg-center opacity-80" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCZLZNQTl9KuFAbPmJzF_loVhekGcWgsg_nhSt8_91-WAKSACX7ep2CmuP7TKyoJCFLHpJKivoCNcJ6xxEWjurx8YOBA9n9QfL4Zww3wGpBrpKaGkeJI_rUbakjZrFEtgft_VJLSx00eM8jzVQE8-KzfhCai-j-z2SiL48R6GxjulP31IFA7GsvCd0LgDKvstwoujQPNULrNEoAqJUdfRzrdxMay6xjo31hZGg4j0OMWniXwZaPol42')"}}></div>
          </motion.div>

          <motion.div whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }} className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-sm flex flex-col transition-all">
            <span className="inline-flex p-2 bg-surface-variant text-primary rounded-lg w-fit mb-4">
               <ShieldCheck size={20} />
            </span>
            <h3 className="font-headline text-lg text-on-surface mb-1 font-bold">Buy & Sell Securely</h3>
            <p className="font-body text-sm text-on-surface-variant">Verified listings and secure escrow payments ensure peace of mind for both buyers and sellers.</p>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} className="md:col-span-2 bg-primary-container text-on-primary-container rounded-xl p-8 flex items-center justify-between shadow-sm relative overflow-hidden transition-all">
            <div className="relative z-10 max-w-lg">
              <h3 className="font-headline text-xl mb-2 font-bold flex items-center gap-2">
                <CheckCircle className="text-secondary-container" size={20} /> Certified Equipment
              </h3>
              <p className="font-body text-sm opacity-90">Every machine undergoes a rigorous 50-point inspection before listing to guarantee performance and safety.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Available Near You */}
      <section className="py-20 bg-surface-container-lowest border-t border-surface-variant">
        <div className="max-w-[1280px] mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="font-headline text-3xl text-on-surface mb-2 font-bold">Available Near You</h2>
              <p className="font-body text-base text-on-surface-variant">Top-rated machinery ready for immediate deployment.</p>
            </div>
            <Link to="/rent" className="font-label text-sm text-primary border border-primary rounded-full px-4 py-2 hover:bg-surface-container transition-colors">
              View All Listings
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MACHINES.map((machine) => (
              <motion.div 
                whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }}
                key={machine.id} 
                className={`bg-surface rounded-xl border ${machine.featured ? 'border-t-4 border-t-primary border-outline-variant' : 'border-outline-variant'} overflow-hidden transition-all duration-300 flex flex-col relative`}
              >
                {machine.featured && (
                   <div className="absolute top-4 right-4 z-20">
                     <span className="bg-primary text-on-primary font-label text-[10px] px-2 py-1 rounded-sm shadow-sm uppercase tracking-wider">Featured</span>
                   </div>
                )}
                <div className="relative h-48 bg-surface-container-low overflow-hidden">
                  <img src={machine.img} alt={machine.name} className="w-full h-full object-cover mix-blend-multiply hover:scale-110 transition-transform duration-700" />
                  {!machine.featured && (
                    <div className="absolute top-2 right-2 bg-surface/90 backdrop-blur text-primary font-label text-xs px-2 py-1 rounded-full border border-primary/20 flex items-center gap-1 shadow-sm">
                      <Star size={12} className="fill-current" /> {machine.rating}
                    </div>
                  )}
                  <div className={`absolute bottom-2 left-2 ${machine.statusColor} font-label text-[10px] px-2 py-1 rounded-full shadow-sm`}>
                    {machine.status}
                  </div>
                </div>
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-headline text-lg text-on-surface font-bold truncate mb-1">{machine.name}</h3>
                  <p className="font-body text-sm text-on-surface-variant mb-4 flex items-center gap-1">
                    <MapPin size={14} className="text-outline" /> {machine.location}
                  </p>
                  <div className="mt-auto pt-4 border-t border-surface-variant flex items-center justify-between">
                    <div>
                      <span className="font-headline text-xl text-primary font-bold">${machine.price}</span>
                      <span className="font-body text-sm text-on-surface-variant">/day</span>
                    </div>
                    <button className="bg-surface border border-outline-variant text-primary font-label text-sm px-3 py-1.5 rounded-lg hover:bg-primary hover:text-on-primary hover:border-primary transition-colors shadow-sm hover:scale-105 active:scale-95">
                      {machine.status === "Available Now" ? "Rent Now" : "Reserve"}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-primary text-on-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #ffffff 0, #ffffff 1px, transparent 1px, transparent 20px)' }}></div>
        <div className="max-w-[1280px] mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="md:w-1/3 text-center md:text-left">
            <h2 className="font-headline text-3xl font-bold mb-2">The Network You Can Trust</h2>
            <p className="font-body text-base text-primary-fixed-dim">Join thousands of agricultural professionals optimizing their operations with AgriWheel's secure platform.</p>
          </div>
          <div className="md:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-6 w-full">
            <motion.div whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }} className="text-center p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10 transition-colors cursor-default">
              <div className="font-display text-4xl text-primary-fixed font-bold mb-1">15k+</div>
              <div className="font-label text-xs uppercase tracking-wider text-on-primary/80">Active Farmers</div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }} className="text-center p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10 transition-colors cursor-default">
              <div className="font-display text-4xl text-primary-fixed font-bold mb-1">8k+</div>
              <div className="font-label text-xs uppercase tracking-wider text-on-primary/80">Machinery Listed</div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }} className="text-center p-4 bg-white/5 rounded-xl backdrop-blur-sm border border-white/10 col-span-2 md:col-span-1 transition-colors cursor-default">
              <div className="font-display text-4xl text-primary-fixed font-bold mb-1">50k+</div>
              <div className="font-label text-xs uppercase tracking-wider text-on-primary/80">Successful Bookings</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-surface max-w-[1280px] mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl text-on-surface mb-2 font-bold">Farmer Feedback</h2>
          <p className="font-body text-base text-on-surface-variant max-w-2xl mx-auto">Hear how AgriWheel is transforming operations on the ground.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }} className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant shadow-sm flex flex-col transition-all cursor-default">
            <div className="flex items-center gap-1 text-primary mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} className="fill-current" />)}
            </div>
            <p className="font-body text-base text-on-surface italic mb-6 flex-1">"AgriWheel saved our harvest this year. When our primary combine broke down, we were able to rent a replacement within hours from a farm just 10 miles away. The platform is seamless and the insurance coverage gave us peace of mind."</p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-primary font-headline font-bold">RW</div>
              <div>
                <div className="font-label text-sm text-on-surface">Robert Wright</div>
                <div className="font-body text-xs text-on-surface-variant">Wheat Farmer, Kansas</div>
              </div>
            </div>
          </motion.div>
          <motion.div whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }} className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant shadow-sm flex flex-col transition-all cursor-default">
            <div className="flex items-center gap-1 text-primary mb-4">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} className="fill-current" />)}
            </div>
            <p className="font-body text-base text-on-surface italic mb-6 flex-1">"We list our idle equipment on AgriWheel during the off-season. It’s turned depreciating assets into a significant revenue stream. The escrow payment system is bulletproof and the interface is incredibly easy to use."</p>
            <div className="flex items-center gap-4 mt-auto">
              <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-primary font-headline font-bold">SM</div>
              <div>
                <div className="font-label text-sm text-on-surface">Sarah Mitchell</div>
                <div className="font-body text-xs text-on-surface-variant">Operations Manager, Green Acres</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

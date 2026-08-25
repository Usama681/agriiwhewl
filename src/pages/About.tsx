import { motion } from 'motion/react';
import { 
  Tractor, MapPin, Clock, DollarSign, 
  FileText, ShoppingCart, CreditCard,
  Users, Settings, ShieldCheck, CheckCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const FEATURES = [
  {
    icon: <Tractor size={24} />,
    title: "Agricultural Machinery Rental",
    desc: "Access a wide range of reliable tractors, harvesters, and implements."
  },
  {
    icon: <MapPin size={24} />,
    title: "Nearby Machinery Search",
    desc: "Find equipment available in your immediate vicinity to reduce transit time."
  },
  {
    icon: <Clock size={24} />,
    title: "Real-Time Availability",
    desc: "Check instant booking schedules and secure your machinery without delays."
  },
  {
    icon: <DollarSign size={24} />,
    title: "Transparent Pricing",
    desc: "Clear upfront costs with no hidden fees, helping you budget accurately."
  },
  {
    icon: <FileText size={24} />,
    title: "Digital Contracts & Invoices",
    desc: "Paperless and secure record-keeping for all your rental transactions."
  },
  {
    icon: <ShoppingCart size={24} />,
    title: "Second-Hand Marketplace",
    desc: "Buy and sell verified used agricultural machinery safely and securely."
  },
  {
    icon: <CreditCard size={24} />,
    title: "Flexible Payment Options",
    desc: "Multiple payment gateways and escrow services to ensure secure transfers."
  }
];

const TARGET_USERS = [
  {
    icon: <Tractor size={32} />,
    title: "Farmers",
    desc: "Find and rent the exact machinery you need, when you need it, avoiding heavy upfront costs."
  },
  {
    icon: <Users size={32} />,
    title: "Machinery Owners",
    desc: "List your idle machinery for rental or sale, turning depreciating assets into revenue streams."
  },
  {
    icon: <Settings size={32} />,
    title: "Administrators",
    desc: "Manage users, monitor machinery quality, handle bookings, and oversee platform integrity."
  }
];

export default function About() {
  return (
    <div className="w-full flex flex-col mt-16">
      {/* 1. Hero Section */}
      <section className="relative w-full overflow-hidden bg-surface-container-high py-24 md:py-32 px-4">
        <div className="absolute inset-0 z-0">
          <div className="bg-cover bg-center w-full h-full opacity-30" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDvMmGovAJSUwK9-L9-olVJsEW1Wl_KbtE1Dlqzc3n3sGIMtedM81GYzmlwWFFiz7cNEjq4xpIflhYI8A9BoMcPw-4DVEqaplzGRteBo_joIComv16-zhjuOEOwpbugAT8uMQN247JROvfC1QP_51wUZ4q6d4tjQOIqp8OsICV95WD1Zsw4iQgcVzVIB0yo1f25k9FDBixb6OoNunzlzzldUM4qSFSD600hvkOTEKmJPcHpME5eRVxQ')" }}></div>
          <div className="absolute inset-0 bg-gradient-to-b from-surface via-surface/90 to-surface"></div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-[1280px] mx-auto relative z-10 flex flex-col items-center text-center"
        >
          <h1 className="font-display text-4xl md:text-5xl text-primary mb-6 font-bold tracking-tight">
            About AgriWheel
          </h1>
          <p className="font-headline text-xl md:text-2xl text-on-surface mb-6 max-w-3xl leading-tight">
            Making Agricultural Machinery Accessible, Affordable & Simple
          </p>
          <p className="font-body text-lg text-on-surface-variant mb-10 max-w-2xl">
            We are revolutionizing how farming equipment is shared. By bridging the gap between those who own machinery and those who need it, we aim to modernize agriculture through connection.
          </p>
          <Link to="/rent" className="bg-primary text-on-primary rounded-full px-8 py-3 font-label text-sm hover:bg-primary-container hover:text-on-primary-container transition-colors shadow-sm">
            Explore Machinery
          </Link>
        </motion.div>
      </section>

      {/* 2. Who We Are */}
      <section className="py-20 bg-surface px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-headline text-3xl text-primary mb-6 font-bold">Who We Are</h2>
          <p className="font-body text-lg text-on-surface-variant leading-relaxed">
            AgriWheel is a digital agricultural machinery rental and marketplace platform connecting farmers, machinery owners, and administrators. Our platform is meticulously designed to make heavy agricultural machinery easier to access and far more affordable, allowing farmers to focus on what they do best: growing.
          </p>
        </div>
      </section>

      {/* 3. The Problem We Solve */}
      <section className="py-20 bg-surface-container-lowest border-y border-outline-variant px-4">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl text-primary mb-4 font-bold">The Problem We Solve</h2>
            <p className="font-body text-base text-on-surface-variant max-w-2xl mx-auto">
              Small and medium-scale farmers face significant hurdles when trying to scale their operations. AgriWheel was built to overcome these exact challenges.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "High machinery purchase costs",
              "Ongoing maintenance expenses",
              "Limited machinery availability during peak seasons",
              "Difficulty finding nearby machinery",
              "Unreliable, informal rental arrangements",
              "Booking conflicts and communication delays"
            ].map((problem, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={i} 
                className="flex items-start gap-3 p-4 bg-error-container/20 border border-error-container rounded-xl"
              >
                <div className="mt-1 text-error">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>
                </div>
                <p className="font-body text-base text-on-surface font-medium">{problem}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. What AgriWheel Offers */}
      <section className="py-24 bg-surface px-4">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl text-primary mb-4 font-bold">What AgriWheel Offers</h2>
            <p className="font-body text-base text-on-surface-variant max-w-2xl mx-auto">
              A complete ecosystem of tools designed to streamline your farming operations securely.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {FEATURES.map((feature, i) => (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                key={i} 
                className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col items-start"
              >
                <div className="p-3 bg-secondary-container text-on-secondary-container rounded-lg mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-headline text-lg font-bold text-on-surface mb-2">{feature.title}</h3>
                <p className="font-body text-sm text-on-surface-variant">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Our Mission */}
      <section className="py-24 bg-primary text-on-primary relative overflow-hidden px-4">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #ffffff 0, #ffffff 1px, transparent 1px, transparent 20px)' }}></div>
        <div className="max-w-4xl mx-auto relative z-10 text-center">
          <h2 className="font-headline text-3xl mb-6 font-bold text-primary-fixed">Our Mission</h2>
          <p className="font-body text-xl md:text-2xl leading-relaxed text-on-primary">
            AgriWheel aims to simplify access to agricultural machinery through technology, dramatically reduce farming costs, save farmers' precious time, and ultimately improve global agricultural efficiency.
          </p>
        </div>
      </section>

      {/* 6. Who Can Use AgriWheel */}
      <section className="py-24 bg-surface px-4">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl text-primary mb-4 font-bold">Who Can Use AgriWheel?</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TARGET_USERS.map((user, i) => (
              <div key={i} className="bg-surface-container-lowest border-t-4 border-t-primary border-outline-variant rounded-xl p-8 shadow-sm flex flex-col items-center text-center">
                <div className="p-4 bg-surface-container rounded-full text-primary mb-6">
                  {user.icon}
                </div>
                <h3 className="font-headline text-2xl font-bold text-on-surface mb-4">{user.title}</h3>
                <p className="font-body text-base text-on-surface-variant">{user.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Choose AgriWheel */}
      <section className="py-20 bg-surface-container-low px-4">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="font-headline text-3xl text-primary mb-8 font-bold">Why Choose AgriWheel</h2>
            <div className="space-y-6">
              {[
                { title: "Easy Access", desc: "User-friendly platform accessible from any device." },
                { title: "Affordable Solutions", desc: "Pay only for what you use, when you use it." },
                { title: "Location-Based Search", desc: "Minimize transport logistics by renting locally." },
                { title: "Transparent & Reliable", desc: "Verified users, insured equipment, and clear contracts." },
                { title: "One Complete Platform", desc: "Rent, buy, sell, and manage—all in one place." }
              ].map((benefit, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="text-primary mt-1"><CheckCircle size={24} /></div>
                  <div>
                    <h4 className="font-headline text-lg font-bold text-on-surface">{benefit.title}</h4>
                    <p className="font-body text-on-surface-variant">{benefit.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 w-full h-full min-h-[400px] rounded-2xl overflow-hidden shadow-md">
            <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAd7SNJ9vh3hIh0rfJZ2G88elHEb1YwS2sWkXoJAJNJUNan-jf0wA0jySuLpFFymwJ0OaqA_vTQNbPd6E9DHCn4EMD_PMnNJRMaEdQCTwpGkOexm4weFhbY3BzBolZj2hNjduPD4MtWrs3XmP-FT73u0GdVa0QzF3bBrCAoRZPPTKsbN0YIhXia4yWZLq7yg5wmAF75Vh4BuNqKcbcROowVFpknDdBAtCCOFJpZgeWSnrDfa5cMy_6p')" }}></div>
          </div>
        </div>
      </section>

      {/* 8. Vision & 9. CTA Section */}
      <section className="py-32 bg-surface text-center px-4">
        <div className="max-w-4xl mx-auto">
          <ShieldCheck size={48} className="text-primary mx-auto mb-8" />
          <h2 className="font-display text-3xl md:text-4xl text-on-surface font-bold mb-6 italic">
            "We envision a future where farmers can easily access the agricultural machinery they need without having to purchase expensive equipment themselves."
          </h2>
          <p className="font-headline text-xl text-primary font-bold mb-16 tracking-wide">
            AgriWheel — Connecting Farmers with the Machinery They Need.
          </p>
          
          <div className="bg-surface-container rounded-2xl p-10 border border-primary/20 shadow-sm">
            <h3 className="font-headline text-2xl text-on-surface font-bold mb-8">Ready to Find the Right Machinery?</h3>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/rent" className="bg-primary text-on-primary font-label text-base px-8 py-4 rounded-xl hover:bg-primary-container hover:text-on-primary-container transition-all shadow-sm hover:shadow-md">
                Rent Machinery
              </Link>
              <Link to="/buy" className="bg-surface-container-lowest border-2 border-primary text-primary font-label text-base px-8 py-4 rounded-xl hover:bg-primary/5 transition-all">
                Explore Marketplace
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

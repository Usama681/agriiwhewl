import { useState } from 'react';
import { ArrowRight, UserPlus, Loader2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import BrandLogo from '../components/BrandLogo';

export default function Register() {
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate registration processing delay for a professional feel
    setTimeout(() => {
      setIsLoading(false);
      navigate('/');
      window.scrollTo(0, 0);
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex-1 flex flex-col items-center justify-center mt-16 px-4 bg-surface min-h-[calc(100vh-4rem)] py-12"
    >
      <div className="w-full max-w-lg bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant p-8 md:p-10 relative overflow-hidden">
        {/* Subtle decorative background */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container opacity-20 blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        
        <div className="relative z-10">
          <div className="flex flex-col items-center mb-8">
            <Link to="/" className="mb-6 group">
              <BrandLogo size={80} className="group-hover:scale-105 transition-transform" />
            </Link>
            <h1 className="font-headline text-3xl font-bold text-on-surface mb-2">Create an Account</h1>
            <p className="font-body text-sm text-on-surface-variant text-center">
              Join thousands of agricultural professionals on AgriWheel.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <label className="font-label text-sm text-on-surface" htmlFor="firstName">First Name</label>
                <input 
                  type="text" 
                  id="firstName"
                  placeholder="John"
                  className="w-full px-4 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  required
                />
              </div>
              <div className="space-y-1.5">
                <label className="font-label text-sm text-on-surface" htmlFor="lastName">Last Name</label>
                <input 
                  type="text" 
                  id="lastName"
                  placeholder="Doe"
                  className="w-full px-4 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-label text-sm text-on-surface" htmlFor="email">Email Address</label>
              <input 
                type="email" 
                id="email"
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                required
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="font-label text-sm text-on-surface" htmlFor="role">I want to...</label>
              <div className="relative">
                <select 
                  id="role"
                  className="w-full px-4 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all appearance-none"
                >
                  <option value="rent">Rent Machinery (Farmer)</option>
                  <option value="list">List Machinery (Owner)</option>
                  <option value="both">Both Rent and List</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none text-on-surface-variant">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-label text-sm text-on-surface" htmlFor="password">Password</label>
              <input 
                type="password" 
                id="password"
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                required
              />
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full bg-primary text-on-primary font-label text-sm py-3 rounded-xl hover:bg-primary-container hover:text-on-primary-container transition-all shadow-sm hover:shadow flex justify-center items-center gap-2 group mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Creating Account...
                </>
              ) : (
                <>
                  <UserPlus size={18} />
                  Create Account
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-outline-variant text-center">
            <p className="font-body text-sm text-on-surface-variant">
              Already have an account?{' '}
              <Link to="/login" className="font-label text-primary hover:underline">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';

export default function Footer() {
  return (
    <footer className="bg-surface-container-highest border-t border-outline-variant w-full mt-auto py-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 px-6 md:px-10 max-w-[1280px] mx-auto">
        <div className="col-span-2 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-4 group">
            <BrandLogo size={48} className="group-hover:scale-105" />
            <div className="font-headline text-xl font-bold text-primary">AgriWheel</div>
          </Link>
          <p className="font-body text-sm text-on-surface-variant mb-4">Reliable Agricultural Commerce.</p>
          <div className="font-body text-sm text-on-surface-variant">
            &copy; 2024 AgriWheel. All rights reserved.
          </div>
        </div>
        
        <div>
          <h4 className="font-label text-sm text-primary font-bold mb-3">Marketplace</h4>
          <ul className="space-y-2">
            <li><Link to="#" className="font-body text-sm text-on-surface-variant hover:underline hover:text-primary transition-colors">Tractors</Link></li>
            <li><Link to="#" className="font-body text-sm text-on-surface-variant hover:underline hover:text-primary transition-colors">Harvesters</Link></li>
            <li><Link to="#" className="font-body text-sm text-on-surface-variant hover:underline hover:text-primary transition-colors">Plows</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-label text-sm text-primary font-bold mb-3">Company</h4>
          <ul className="space-y-2">
            <li><Link to="#" className="font-body text-sm text-on-surface-variant hover:underline hover:text-primary transition-colors">Our Story</Link></li>
            <li><Link to="#" className="font-body text-sm text-on-surface-variant hover:underline hover:text-primary transition-colors">Careers</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-label text-sm text-primary font-bold mb-3">Legal</h4>
          <ul className="space-y-2">
            <li><Link to="#" className="font-body text-sm text-on-surface-variant hover:underline hover:text-primary transition-colors">Privacy Policy</Link></li>
            <li><Link to="#" className="font-body text-sm text-on-surface-variant hover:underline hover:text-primary transition-colors">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

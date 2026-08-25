import { Tractor } from 'lucide-react';

export default function BrandLogo({ size = 40, className = "" }: { size?: number, className?: string }) {
  return (
    <div 
      className={`relative flex items-center justify-center shrink-0 transition-all duration-300 ${className}`} 
      style={{ width: size, height: size }}
    >
      <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4kBOCj2CeNb0eiBnrCo0BKq8N1acjGlwS6YE4dKpmNQ&s=10" 
        alt="AgriWheel Logo"
        className="w-full h-full object-contain mix-blend-multiply"
      />
    </div>
  );
}

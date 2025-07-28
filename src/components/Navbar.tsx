import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, ShoppingCart } from 'lucide-react';

export const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navItems = ['Home', 'Products', 'Contact us'];
  const authItems = ['Login', 'Signup'];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navbar backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <div className="text-3xl font-bold text-gold animate-glow">
            <span className="relative">
              ARNE
              <div className="absolute inset-0 bg-gradient-to-r from-gold to-gold-dark bg-clip-text text-transparent animate-shimmer"></div>
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex items-center space-x-6">
          {navItems.map((item) => (
            <Button
              key={item}
              variant="ghost"
              className="text-white hover:text-gold hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
            >
              {item}
            </Button>
          ))}
          
          {isLoggedIn ? (
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:text-gold hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
              >
                <Heart className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:text-gold hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
              >
                <ShoppingCart className="h-5 w-5" />
              </Button>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              {authItems.map((item) => (
                <Button
                  key={item}
                  variant={item === 'Signup' ? 'default' : 'outline'}
                  className={
                    item === 'Signup'
                      ? 'bg-gold hover:bg-gold-dark text-black font-semibold transition-all duration-300 transform hover:scale-105'
                      : 'border-gold text-gold hover:bg-gold hover:text-black transition-all duration-300 transform hover:scale-105'
                  }
                  onClick={() => item === 'Login' && setIsLoggedIn(true)}
                >
                  {item}
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
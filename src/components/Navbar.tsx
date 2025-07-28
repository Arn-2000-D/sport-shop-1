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
        {/* 3D Golden Logo */}
        <div className="flex items-center">
          <div className="relative">
            <div className="text-4xl font-bold text-gold transform perspective-1000 rotate-x-12 rotate-y-6">
              <span className="relative inline-block transform-gpu" 
                    style={{
                      textShadow: `
                        0 1px 0 hsl(var(--gold-dark)),
                        0 2px 0 hsl(var(--gold-dark)),
                        0 3px 0 hsl(var(--gold-dark)),
                        0 4px 0 hsl(var(--gold-dark)),
                        0 5px 0 hsl(var(--gold-dark)),
                        0 6px 0 hsl(var(--gold-dark)),
                        0 7px 0 hsl(var(--gold-dark)),
                        0 8px 0 hsl(var(--gold-dark)),
                        0 0 20px rgba(255, 215, 0, 0.5),
                        0 0 40px rgba(255, 215, 0, 0.3)
                      `,
                      background: 'linear-gradient(45deg, #FFD700, #FFA500, #FFD700)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text'
                    }}>
                ARNE
              </span>
            </div>
            <div className="absolute inset-0 text-4xl font-bold opacity-30 blur-sm"
                 style={{
                   background: 'linear-gradient(45deg, #FFD700, #FFA500)',
                   WebkitBackgroundClip: 'text',
                   WebkitTextFillColor: 'transparent',
                   backgroundClip: 'text',
                   transform: 'translateZ(-10px)'
                 }}>
              ARNE
            </div>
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
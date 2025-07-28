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
          <div className="relative perspective-1000">
            {/* Main logo */}
            <div className="text-5xl font-orbitron font-black text-gold transform-gpu animate-glow">
              <span className="relative inline-block" 
                    style={{
                      textShadow: `
                        0 1px 0 #B8860B,
                        0 2px 0 #B8860B,
                        0 3px 0 #B8860B,
                        0 4px 0 #B8860B,
                        0 5px 0 #B8860B,
                        0 6px 0 #B8860B,
                        0 7px 0 #B8860B,
                        0 8px 0 #B8860B,
                        0 9px 0 #B8860B,
                        0 10px 0 #B8860B,
                        0 15px 25px rgba(0, 0, 0, 0.8),
                        0 0 30px rgba(255, 215, 0, 0.8),
                        0 0 60px rgba(255, 215, 0, 0.6),
                        0 0 90px rgba(255, 215, 0, 0.4)
                      `,
                      background: 'linear-gradient(45deg, #FFD700 0%, #FFA500 25%, #FFD700 50%, #FF8C00 75%, #FFD700 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                      transform: 'rotateX(15deg) rotateY(-10deg) translateZ(20px)',
                      filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.5))'
                    }}>
                ARNE
              </span>
            </div>
            
            {/* Shadow layer */}
            <div className="absolute inset-0 text-5xl font-orbitron font-black opacity-20 blur-md"
                 style={{
                   background: 'linear-gradient(45deg, #B8860B, #8B4513)',
                   WebkitBackgroundClip: 'text',
                   WebkitTextFillColor: 'transparent',
                   backgroundClip: 'text',
                   transform: 'rotateX(15deg) rotateY(-10deg) translateZ(-20px) translateY(5px)'
                 }}>
              ARNE
            </div>
            
            {/* Deep shadow */}
            <div className="absolute inset-0 text-5xl font-orbitron font-black opacity-10 blur-lg"
                 style={{
                   color: '#000',
                   transform: 'rotateX(15deg) rotateY(-10deg) translateZ(-40px) translateY(10px) translateX(3px)'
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
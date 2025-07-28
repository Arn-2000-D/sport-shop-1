import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Heart, ShoppingCart, Menu, X } from 'lucide-react';

export const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = ['Home', 'Products', 'Contact us'];
  const authItems = ['Login', 'Signup'];

  const gohome = () => {
    window.location.href = "/";
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navbar backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* 3D Golden Logo */}
        <div className="flex items-center">
          <div className="relative perspective-1000">
            {/* Main logo */}
            <div style={{ borderRadius: '10px' }} className="text-5xl font-orbitron font-black text-gold transform-gpu ">
              <img src="./logo.png" style={{ height: '45px', borderRadius: '10px', boxShadow: '0px 0px 10px 3px rgba(255,255,255,0.7)' }} alt="" />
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

        {/* Desktop Navigation Items */}
        <div className="hidden md:flex items-center space-x-6">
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

        {/* Hamburger Icon for Mobile */}
        <div className="md:hidden flex items-center">
          <Button
            variant="ghost"
            size="icon"
            className="text-white hover:text-gold"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </Button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-navbar/95 backdrop-blur-md border-t border-white/10 px-4 py-4 flex flex-col space-y-4 animate-fade-in-down">
          {navItems.map((item) => (
            <Button
              key={item}
              variant="ghost"
              className="w-full text-left text-white hover:text-gold hover:bg-white/10 transition-all duration-300"
            >
              {item}
            </Button>
          ))}
          <div className="flex flex-col space-y-2 mt-2">
            {isLoggedIn ? (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:text-gold hover:bg-white/10 transition-all duration-300"
                >
                  <Heart className="h-5 w-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:text-gold hover:bg-white/10 transition-all duration-300"
                >
                  <ShoppingCart className="h-5 w-5" />
                </Button>
              </>
            ) : (
              authItems.map((item) => (
                <Button
                  key={item}
                  variant={item === 'Signup' ? 'default' : 'outline'}
                  className={
                    item === 'Signup'
                      ? 'bg-gold hover:bg-gold-dark text-black font-semibold transition-all duration-300'
                      : 'border-gold text-gold hover:bg-gold hover:text-black transition-all duration-300'
                  }
                  onClick={() => item === 'Login' && setIsLoggedIn(true)}
                >
                  {item}
                </Button>
              ))
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
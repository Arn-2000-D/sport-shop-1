import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { X, Star, Gift } from 'lucide-react';

export const WelcomeModal = () => {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const hasSeenModal = localStorage.getItem('hasSeenWelcomeModal');
    if (!hasSeenModal) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('hasSeenWelcomeModal', 'true');
  };

  return (
    <Dialog  open={isOpen} onOpenChange={handleClose}>
      <DialogContent style={{height:'100vh', overflowY:'auto'}} className="max-w-2xl bg-gradient-to-br from-black/90 to-gray-900/90 border-gold/30 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-gold-dark/5 opacity-20"></div>
        
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          <X className="h-4 w-4 text-gold" />
          <span className="sr-only">Close</span>
        </button>

        <DialogHeader className="text-center space-y-4 pt-6">
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-gold to-gold-dark rounded-full flex items-center justify-center animate-glow">
            <Gift className="h-10 w-10 text-black" />
          </div>
          
          <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-gold to-gold-dark bg-clip-text text-transparent">
            Welcome to ARNE Boxing!
          </DialogTitle>
          
          <div className="space-y-4 text-center">
            <p className="text-lg text-gray-300">
              🥊 <strong>EXCLUSIVE GRAND OPENING OFFER</strong> 🥊
            </p>
            
            <div className="bg-gradient-to-r from-gold/20 to-gold-dark/20 p-6 rounded-lg border border-gold/30">
              <p className="text-xl font-semibold text-gold mb-2">
                🌟 FREE Daily Star Reward! 🌟
              </p>
              <p className="text-gray-300 mb-4">
                Login daily to earn exclusive stars and unlock amazing rewards!
                Get premium boxing gear, discounts, and special access to new products.
              </p>
              
              <div className="flex justify-center items-center space-x-2 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="h-6 w-6 text-gold fill-gold animate-pulse"
                    style={{ animationDelay: `${star * 0.2}s` }}
                  />
                ))}
              </div>
              
              <p className="text-sm text-gold font-medium">
                ⚡ Limited Time: Get 50% OFF your first purchase!
              </p>
            </div>
            
            <div className="text-center space-y-2">
              <p className="text-gray-300">
                <strong>Professional Boxing Equipment</strong> • <strong>Champion Quality</strong> • <strong>Unbeatable Prices</strong>
              </p>
              <p className="text-sm text-gray-400">
                Used by professional fighters worldwide. Join the champions!
              </p>
            </div>
          </div>
        </DialogHeader>

        <div className="flex flex-col sm:flex-row gap-3 pt-6">
          <Button
            onClick={handleClose}
            className="flex-1 bg-gold hover:bg-gold-dark text-black font-semibold text-lg py-3"
          >
            Start Shopping Now!
          </Button>
          <Button
            onClick={handleClose}
            variant="outline"
            className="flex-1 border-gold text-gold hover:bg-gold hover:text-black"
          >
            Explore Products
          </Button>
        </div>
        
        <p className="text-xs text-center text-gray-400 pt-2">
          * Daily star rewards available for registered users only
        </p>
      </DialogContent>
    </Dialog>
  );
};
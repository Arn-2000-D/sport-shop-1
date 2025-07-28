import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart } from 'lucide-react';

interface ProductCardProps {
  image: string;
  title: string;
  price: string;
  originalPrice?: string;
}

export const ProductCard = ({ image, title, price, originalPrice }: ProductCardProps) => {
  return (
    <Card style={{border:'1px solid white' , borderRadius:'0px'}} className="group cursor-pointer border-0 bg-white/10 backdrop-blur-md hover:bg-white/20 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
      <CardContent className="p-6">
        <div className="relative overflow-hidden rounded-lg mb-4">
          <img
            src={image}
            alt={title}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 bg-white/20 hover:bg-white/30 text-white"
          >
            <Heart className="h-4 w-4" />
          </Button>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        
        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-gold transition-colors">
          {title}
        </h3>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-gold">{price}</span>
            {originalPrice && (
              <span className="text-sm text-gray-400 line-through">{originalPrice}</span>
            )}
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" className="flex-1 border-gold text-gold hover:bg-gold hover:text-black">
            Read More
          </Button>
          <Button size="sm" className="flex-1 bg-gold hover:bg-gold-dark text-black">
            Buy Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
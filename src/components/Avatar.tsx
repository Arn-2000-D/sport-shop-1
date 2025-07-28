import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface AvatarProps {
  image: string;
  name: string;
  role: string;
  description: string;
}

export const Avatar = ({ image, name, role, description }: AvatarProps) => {
  return (
    <Card style={{border:'1px solid white', borderRadius:'0px' }} className="group bg-white/10 backdrop-blur-md border-1 hover:bg-white/15 hover:text-dark transition-all ">
      <CardContent className="p-6 text-center">
        <div className="relative mx-auto mb-4 w-24 h-24 rounded-full overflow-hidden ring-4 ring-gold/50 group-hover:ring-gold transition-all duration-300">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        
        <h3 className="text-lg font-semibold text-white mb-1">{name}</h3>
        <p className="text-gold text-sm font-medium mb-3">{role}</p>
        {/* <p className="text-gray-300 text-sm mb-4 line-clamp-3">{description}</p> */}
        
        <Button 
          variant="outline" 
          size="sm" 
          className="border-gold text-gold hover:bg-gold hover:text-black transition-all duration-300"
        >
          Read More
        </Button>
      </CardContent>
    </Card>
  );
};
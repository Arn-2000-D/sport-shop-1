import { StarBackground } from '@/components/StarBackground';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { HeroSlider } from '@/components/HeroSlider';
import { ProductCard } from '@/components/ProductCard';
import { Avatar } from '@/components/Avatar';
import { WelcomeModal } from '@/components/WelcomeModal';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Users, TrendingUp, Calendar, Star } from 'lucide-react';

const Index = () => {
  const products = [
    {
      image: "https://images.unsplash.com/photo-1544347481-6d069ca4529a?w=400&h=300&fit=crop",
      title: "Professional Boxing Gloves",
      price: "$89.99",
      originalPrice: "$129.99"
    },
    {
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      title: "Heavy Training Bag",
      price: "$199.99",
      originalPrice: "$299.99"
    },
    {
      image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?w=400&h=300&fit=crop",
      title: "Speed Bag Platform",
      price: "$149.99"
    },
    {
      image: "https://images.unsplash.com/photo-1526401485004-46910ecc8e51?w=400&h=300&fit=crop",
      title: "Boxing Headgear",
      price: "$79.99",
      originalPrice: "$119.99"
    },
    {
      image: "https://images.unsplash.com/photo-1506606401543-2e73709cebb4?w=400&h=300&fit=crop",
      title: "Training Hand Wraps",
      price: "$24.99"
    },
    {
      image: "https://images.unsplash.com/photo-1434596922112-19c563067271?w=400&h=300&fit=crop",
      title: "Boxing Shoes",
      price: "$139.99",
      originalPrice: "$189.99"
    }
  ];

  const teamMembers = [
    {
      image: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=200&h=200&fit=crop",
      name: "Mike Champion",
      role: "Head Trainer",
      description: "Former world champion with 20+ years of experience in professional boxing training."
    },
    {
      image: "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=200&h=200&fit=crop",
      name: "Sarah Fighter",
      role: "Equipment Specialist",
      description: "Expert in boxing gear selection and professional equipment consultation."
    },
    {
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=200&h=200&fit=crop",
      name: "Rocky Trainer",
      role: "Fitness Coach",
      description: "Certified fitness trainer specializing in boxing conditioning and strength training."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <StarBackground />
      <WelcomeModal />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative">
        <HeroSlider />
      </section>

      {/* Advertisement Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-gold/20 to-gold-dark/20 p-12 rounded-2xl border border-gold/30 backdrop-blur-md">
            <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gold to-gold-dark bg-clip-text text-transparent">
              CHAMPION GRADE BOXING FACILITY
            </h2>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Where legends are made and champions are born. Experience the ultimate boxing journey with our premium equipment trusted by professionals worldwide.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-gold mb-2">15+</div>
                <div className="text-gray-300">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gold mb-2">50K+</div>
                <div className="text-gray-300">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gold mb-2">100%</div>
                <div className="text-gray-300">Quality Guarantee</div>
              </div>
            </div>
            <Button size="lg" className="bg-gold hover:bg-gold-dark text-black text-lg px-12 py-4">
              Explore Our Facility
            </Button>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-white">
            Special Products
          </h2>
          <p className="text-xl text-gray-300 text-center mb-12">
            Discover our premium collection of professional boxing equipment
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-white">
            Meet Our Champions
          </h2>
          <p className="text-xl text-gray-300 text-center mb-12">
            Learn from the best trainers and experts in the boxing world
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {teamMembers.map((member, index) => (
              <Avatar key={index} {...member} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-white">
            Our Success Story
          </h2>
          <p className="text-xl text-gray-300 text-center mb-12">
            Building champions and growing stronger every day
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-md border-gold/30">
              <CardContent className="p-8 text-center">
                <Users className="h-12 w-12 text-gold mx-auto mb-4" />
                <div className="text-3xl font-bold text-white mb-2">25,432</div>
                <div className="text-gray-300">Total Members</div>
                <div className="text-sm text-gold mt-2">+15% this month</div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-md border-gold/30">
              <CardContent className="p-8 text-center">
                <TrendingUp className="h-12 w-12 text-gold mx-auto mb-4" />
                <div className="text-3xl font-bold text-white mb-2">$2.4M</div>
                <div className="text-gray-300">Annual Revenue</div>
                <div className="text-sm text-gold mt-2">+32% growth</div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/10 backdrop-blur-md border-gold/30">
              <CardContent className="p-8 text-center">
                <Star className="h-12 w-12 text-gold mx-auto mb-4" />
                <div className="text-3xl font-bold text-white mb-2">4.9/5</div>
                <div className="text-gray-300">Customer Rating</div>
                <div className="text-sm text-gold mt-2">Based on 10k+ reviews</div>
              </CardContent>
            </Card>
          </div>
          
          <div className="mt-16 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Our History</h3>
            <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
              Founded in 2008, ARNE Boxing Equipment started as a small family business with a passion for boxing. 
              Over 15 years, we've grown into one of the most trusted names in professional boxing equipment, 
              serving everyone from amateur enthusiasts to world champions. Our commitment to quality and 
              innovation has made us the go-to choice for boxing gyms and athletes worldwide.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;

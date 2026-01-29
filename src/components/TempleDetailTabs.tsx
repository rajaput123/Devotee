import { useState } from 'react';
import { Temple, Seva } from '@/types/temple';
import { mockSevas } from '@/data/mockData';
import { 
  ArrowLeft, Star, MapPin, Clock, Phone, Navigation, 
  Heart, Share2, ChevronRight, Image as ImageIcon,
  Building2, Calendar, Sparkles, Users, ParkingCircle,
  Utensils, ShowerHead, Accessibility
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SevaCard } from './SevaCard';
import { TempleReviews } from './TempleReviews';
import { TempleGallery } from './TempleGallery';
import { cn } from '@/lib/utils';

import temple1 from '@/assets/temple-1.jpg';
import temple2 from '@/assets/temple-2.jpg';
import temple3 from '@/assets/temple-3.jpg';
import temple4 from '@/assets/temple-4.jpg';
import temple5 from '@/assets/temple-5.jpg';
import temple6 from '@/assets/temple-6.jpg';

const templeImages: Record<string, string> = {
  '1': temple1,
  '2': temple2,
  '3': temple3,
  '4': temple4,
  '5': temple5,
  '6': temple6,
};

interface TempleDetailTabsProps {
  temple: Temple;
  onBack: () => void;
  onBookSeva: (seva: Seva) => void;
}

export function TempleDetailTabs({ temple, onBack, onBookSeva }: TempleDetailTabsProps) {
  const [isLiked, setIsLiked] = useState(false);
  const [activeTab, setActiveTab] = useState('about');
  const templeSevas = mockSevas.filter(s => s.templeId === temple.id);
  const imageUrl = templeImages[temple.id] || temple1;

  const handleCall = () => {
    window.location.href = 'tel:+911234567890';
  };

  const handleDirections = () => {
    const address = encodeURIComponent(`${temple.name}, ${temple.city}, ${temple.state}`);
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${address}`, '_blank');
  };

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: temple.name,
          text: `Check out ${temple.name} in ${temple.city}`,
          url: window.location.href,
        });
      }
    } catch (err) {
      console.log('Share failed:', err);
    }
  };

  const facilities = [
    { icon: ParkingCircle, label: 'Parking', available: true },
    { icon: Utensils, label: 'Prasadam', available: true },
    { icon: ShowerHead, label: 'Restrooms', available: true },
    { icon: Accessibility, label: 'Accessible', available: true },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Hero Image */}
      <div className="relative h-72">
        <img 
          src={imageUrl} 
          alt={temple.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        
        {/* Top Nav */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4 safe-area-top">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={onBack}
            className="bg-card/80 backdrop-blur-sm rounded-full"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex gap-2">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={handleShare}
              className="bg-card/80 backdrop-blur-sm rounded-full"
            >
              <Share2 className="w-5 h-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setIsLiked(!isLiked)}
              className="bg-card/80 backdrop-blur-sm rounded-full"
            >
              <Heart className={cn(
                "w-5 h-5 transition-colors",
                isLiked && "fill-saffron text-saffron"
              )} />
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="-mt-12 relative">
        <div className="bg-background rounded-t-3xl">
          {/* Temple Info Header */}
          <div className="px-4 pt-6 pb-4">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h1 className="font-serif text-2xl font-bold text-foreground mb-1">{temple.name}</h1>
                <p className="text-muted-foreground">{temple.deity}</p>
              </div>
              <div className="flex items-center gap-1 px-3 py-1.5 bg-accent/10 rounded-full">
                <Star className="w-4 h-4 fill-accent text-accent" />
                <span className="font-semibold text-accent">{temple.rating}</span>
              </div>
            </div>

            {/* Quick Info */}
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{temple.city}, {temple.state}</span>
              </div>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Users className="w-4 h-4" />
                <span>{temple.reviewCount.toLocaleString()}+ visits</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={handleCall}
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Temple
              </Button>
              <Button 
                variant="gold" 
                className="flex-1"
                onClick={handleDirections}
              >
                <Navigation className="w-4 h-4 mr-2" />
                Directions
              </Button>
            </div>
          </div>

          {/* Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="w-full justify-start px-4 h-12 bg-transparent border-b border-border rounded-none">
              <TabsTrigger 
                value="about" 
                className="data-[state=active]:border-b-2 data-[state=active]:border-accent data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none"
              >
                <Building2 className="w-4 h-4 mr-1.5" />
                About
              </TabsTrigger>
              <TabsTrigger 
                value="sevas"
                className="data-[state=active]:border-b-2 data-[state=active]:border-accent data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none"
              >
                <Sparkles className="w-4 h-4 mr-1.5" />
                Sevas
              </TabsTrigger>
              <TabsTrigger 
                value="reviews"
                className="data-[state=active]:border-b-2 data-[state=active]:border-accent data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none"
              >
                <Star className="w-4 h-4 mr-1.5" />
                Reviews
              </TabsTrigger>
              <TabsTrigger 
                value="gallery"
                className="data-[state=active]:border-b-2 data-[state=active]:border-accent data-[state=active]:bg-transparent data-[state=active]:shadow-none rounded-none"
              >
                <ImageIcon className="w-4 h-4 mr-1.5" />
                Gallery
              </TabsTrigger>
            </TabsList>

            {/* About Tab */}
            <TabsContent value="about" className="px-4 py-4 space-y-6 mt-0">
              {/* Description */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">About Temple</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{temple.description}</p>
              </div>

              {/* Timings */}
              <div className="p-4 bg-secondary/50 rounded-xl">
                <h3 className="font-medium text-foreground mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-accent" />
                  Temple Timings
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Morning</p>
                    <p className="text-sm font-medium text-foreground">{temple.timings.morning}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Evening</p>
                    <p className="text-sm font-medium text-foreground">{temple.timings.evening}</p>
                  </div>
                </div>
              </div>

              {/* Deity Information */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Deity Information</h3>
                <div className="p-4 bg-card rounded-xl border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{temple.deity}</p>
                      <p className="text-xs text-muted-foreground">Principal Deity</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dress Code */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Dress Code</h3>
                <div className="p-4 bg-card rounded-xl border border-border">
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                      Traditional attire preferred (dhoti, saree)
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                      Modest clothing covering shoulders and knees
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                      Footwear to be removed before entry
                    </li>
                  </ul>
                </div>
              </div>

              {/* Facilities */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Facilities</h3>
                <div className="grid grid-cols-2 gap-3">
                  {facilities.map((facility) => (
                    <div 
                      key={facility.label}
                      className="flex items-center gap-3 p-3 bg-card rounded-xl border border-border"
                    >
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                        <facility.icon className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{facility.label}</p>
                        <p className="text-xs text-muted-foreground">Available</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Address with Map */}
              <div>
                <h3 className="font-serif text-lg font-semibold text-foreground mb-2">Temple Address</h3>
                <div className="bg-card rounded-xl border border-border overflow-hidden">
                  {/* Map Placeholder */}
                  <div className="h-40 bg-secondary relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <MapPin className="w-8 h-8 text-accent" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card/80" />
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-foreground mb-2">
                      {temple.location}, {temple.city}, {temple.state}
                    </p>
                    {temple.distance && (
                      <p className="text-sm text-muted-foreground mb-3">
                        <Navigation className="w-4 h-4 inline mr-1" />
                        {temple.distance} from your location
                      </p>
                    )}
                    <Button 
                      variant="outline" 
                      className="w-full"
                      onClick={handleDirections}
                    >
                      <Navigation className="w-4 h-4 mr-2" />
                      Get Directions
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Sevas Tab */}
            <TabsContent value="sevas" className="px-4 py-4 mt-0">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-lg font-semibold text-foreground">Available Sevas</h2>
                <span className="text-sm text-muted-foreground">{templeSevas.length} sevas</span>
              </div>
              
              <div className="space-y-4">
                {templeSevas.length > 0 ? (
                  templeSevas.map((seva) => (
                    <SevaCard 
                      key={seva.id} 
                      seva={seva}
                      onBook={() => onBookSeva(seva)}
                    />
                  ))
                ) : (
                  <div className="text-center py-8 text-muted-foreground">
                    <Sparkles className="w-12 h-12 mx-auto mb-3 text-muted-foreground/50" />
                    <p>No sevas available at this time</p>
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Reviews Tab */}
            <TabsContent value="reviews" className="mt-0">
              <TempleReviews templeId={temple.id} rating={temple.rating} reviewCount={temple.reviewCount} />
            </TabsContent>

            {/* Gallery Tab */}
            <TabsContent value="gallery" className="mt-0">
              <TempleGallery templeId={temple.id} templeName={temple.name} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}

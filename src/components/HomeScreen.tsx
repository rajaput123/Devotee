import { useState } from 'react';
import { mockTemples, mockSevas } from '@/data/mockData';
import { SearchBar } from '@/components/SearchBar';
import { TempleCard } from '@/components/TempleCard';
import { CategoryChips } from '@/components/CategoryChips';
import { ChevronRight, Users, Flower2, Droplets, Flame, Eye, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Temple, Seva } from '@/types/temple';

import heroTemple from '@/assets/hero-temple.jpg';

interface HomeScreenProps {
  onSelectTemple: (temple: Temple) => void;
  onOpenGroupPlanner?: () => void;
}

const quickActions = [
  { icon: Flower2, label: 'Archana', color: 'text-pink-500' },
  { icon: Droplets, label: 'Abhishekam', color: 'text-blue-500' },
  { icon: Flame, label: 'Homam', color: 'text-orange-500' },
  { icon: Eye, label: 'Darshan', color: 'text-purple-500' },
];

export function HomeScreen({ onSelectTemple, onOpenGroupPlanner }: HomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Archana', 'Abhishekam', 'Homam', 'Darshan', 'Special'];
  const popularTemples = mockTemples.filter(t => t.isPopular);
  const nearbyTemples = mockTemples.slice(0, 4);

  return (
    <div className="pb-24">
      {/* Hero Section */}
      <div className="relative h-56 mb-6">
        <img 
          src={heroTemple} 
          alt="Temple"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h2 className="font-serif text-2xl font-bold text-foreground mb-1">
            Begin Your Sacred Journey
          </h2>
          <p className="text-muted-foreground text-sm">
            Book sevas at temples across India
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <SearchBar 
          value={searchQuery}
          onChange={setSearchQuery}
        />
      </div>

      {/* Categories */}
      <div className="mb-6">
        <CategoryChips 
          categories={categories}
          selected={selectedCategory}
          onChange={setSelectedCategory}
        />
      </div>

      {/* Popular Temples */}
      <div className="mb-8">
        <div className="flex items-center justify-between px-4 mb-4">
          <h2 className="font-serif text-xl font-semibold text-foreground">Popular Temples</h2>
          <Button variant="ghost" size="sm" className="text-accent">
            View All <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex gap-4 px-4 overflow-x-auto pb-2 scrollbar-hide">
          {popularTemples.map((temple) => (
            <TempleCard 
              key={temple.id} 
              temple={temple} 
              variant="featured"
              onClick={() => onSelectTemple(temple)}
            />
          ))}
        </div>
      </div>

      {/* Nearby Temples */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-xl font-semibold text-foreground">Nearby Temples</h2>
          <Button variant="ghost" size="sm" className="text-accent">
            View All <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
        <div className="space-y-3">
          {nearbyTemples.map((temple) => (
            <TempleCard 
              key={temple.id} 
              temple={temple} 
              variant="compact"
              onClick={() => onSelectTemple(temple)}
            />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 px-4">
        <h2 className="font-serif text-xl font-semibold text-foreground mb-4">Quick Actions</h2>
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((seva) => (
            <button 
              key={seva.label}
              className="flex flex-col items-center gap-2 p-3 bg-card rounded-xl border border-border hover:shadow-card transition-all"
            >
              <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                <seva.icon className={`w-5 h-5 ${seva.color}`} />
              </div>
              <span className="text-xs font-medium text-foreground">{seva.label}</span>
            </button>
          ))}
        </div>

        {/* Group Visit Planner Button */}
        {onOpenGroupPlanner && (
          <button
            onClick={onOpenGroupPlanner}
            className="w-full mt-4 flex items-center gap-3 p-4 bg-accent/10 rounded-xl border border-accent/20 hover:bg-accent/20 transition-all"
          >
            <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-medium text-foreground">Plan Group Pilgrimage</p>
              <p className="text-xs text-muted-foreground">Invite family & friends to visit together</p>
            </div>
            <ChevronRight className="w-5 h-5 text-accent" />
          </button>
        )}
      </div>

      {/* Devotional Quote */}
      <div className="mt-8 mx-4 p-6 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl border border-border">
        <div className="lotus-divider text-accent">
          <Sparkles className="w-5 h-5" />
        </div>
        <p className="text-center font-serif text-lg text-foreground italic">
          "When you visit a temple, you are going to receive the blessings of the divine."
        </p>
        <p className="text-center text-sm text-muted-foreground mt-2">- Ancient Wisdom</p>
      </div>
    </div>
  );
}

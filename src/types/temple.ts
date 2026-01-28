export interface Temple {
  id: string;
  name: string;
  deity: string;
  location: string;
  city: string;
  state: string;
  image: string;
  rating: number;
  reviewCount: number;
  timings: {
    morning: string;
    evening: string;
  };
  description: string;
  isPopular?: boolean;
  distance?: string;
}

export interface Seva {
  id: string;
  templeId: string;
  name: string;
  description: string;
  price: number;
  duration: string;
  category: 'archana' | 'abhishekam' | 'homam' | 'darshan' | 'special';
  availability: 'available' | 'limited' | 'booked';
  maxBookings: number;
  currentBookings: number;
  timings: string[];
  image?: string;
}

export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
  remainingSlots: number;
}

export interface FamilyMember {
  id: string;
  name: string;
  relationship: 'self' | 'spouse' | 'parent' | 'child' | 'sibling' | 'grandparent' | 'other';
  gotra?: string;
  rashi?: string;
  nakshatra?: string;
  dateOfBirth?: string;
}

export interface Booking {
  id: string;
  templeId: string;
  sevaId: string;
  userId: string;
  date: string;
  timeSlot: string;
  familyMembers: FamilyMember[];
  gotra: string;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  qrCode: string;
  amount: number;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  avatar?: string;
  familyMembers: FamilyMember[];
  bookings: Booking[];
  credits: number;
  tier: 'silver' | 'gold' | 'platinum';
}

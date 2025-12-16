export interface Style {
  id: string;
  name: string;
  description: string;
  image: string;
  tags: string[];
  priceRange: string;
  duration: string;
  stylistIds: string[];
  category: 'Hair' | 'Nails' | 'Makeup';
}

export interface Stylist {
  id: string;
  name: string;
  photo: string;
  business: string;
  businessType: 'Salon' | 'Independent' | 'Startup';
  rating: number;
  reviewCount: number;
  specialties: string[];
  bio: string;
  serviceCategories: ('Hair' | 'Nails' | 'Makeup')[];
}

export const styles: Style[] = [
  {
    id: '1',
    name: 'Classic French Braid',
    description: 'Elegant braided updo perfect for weddings, formal events, or a polished everyday look. This timeless style combines intricate braiding techniques with modern finishing touches.',
    image: 'https://images.unsplash.com/photo-1764265151075-2119203418bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwYnJhaWRlZCUyMGhhaXJzdHlsZXxlbnwxfHx8fDE3NjU5MDUzNTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Braids', 'Formal', 'Updo'],
    priceRange: '$80 - $150',
    duration: '90 min',
    stylistIds: ['1', '2', '4'],
    category: 'Hair',
  },
  {
    id: '2',
    name: 'Romantic Bridal Updo',
    description: 'Soft, romantic updo designed for the modern bride. Features delicate twists, volume, and can be customized with accessories. Trial session recommended.',
    image: 'https://images.unsplash.com/photo-1759675905846-d9ec793714af?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlkYWwlMjB1cGRvJTIwaGFpcnN0eWxlfGVufDF8fHx8MTc2NTkwNTM1NXww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Bridal', 'Updo', 'Formal'],
    priceRange: '$200 - $350',
    duration: '120 min',
    stylistIds: ['1', '3'],
    category: 'Hair',
  },
  {
    id: '3',
    name: 'Sun-Kissed Balayage',
    description: 'Natural-looking dimensional color that adds depth and brightness. Hand-painted highlights create a seamless, low-maintenance look that grows out beautifully.',
    image: 'https://images.unsplash.com/photo-1706120475559-119ef9294109?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWxheWFnZSUyMGhhaXIlMjBjb2xvcnxlbnwxfHx8fDE3NjU5MDUzNTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Color', 'Balayage', 'Highlights'],
    priceRange: '$180 - $300',
    duration: '150 min',
    stylistIds: ['2', '3', '5'],
    category: 'Hair',
  },
  {
    id: '4',
    name: 'Natural Curly Styling',
    description: 'Expert curly hair cut and styling using specialized techniques. Includes curl pattern analysis, custom cut, and styling tutorial for at-home maintenance.',
    image: 'https://images.unsplash.com/photo-1675881149187-8faaf934e14a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXJseSUyMGhhaXJzdHlsZSUyMHdvbWFufGVufDF8fHx8MTc2NTkwNTM1Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Curly', 'Cut', 'Styling'],
    priceRange: '$90 - $160',
    duration: '90 min',
    stylistIds: ['4', '5'],
    category: 'Hair',
  },
  {
    id: '5',
    name: 'Platinum Blonde Highlights',
    description: 'Bold, bright blonde highlights for a dramatic transformation. Includes toning service to achieve the perfect cool or warm blonde shade.',
    image: 'https://images.unsplash.com/photo-1765490372652-13e7ce0f5dbc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9uZGUlMjBoaWdobGlnaHRzJTIwaGFpcnxlbnwxfHx8fDE3NjU5MDUzNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Color', 'Highlights', 'Blonde'],
    priceRange: '$220 - $380',
    duration: '180 min',
    stylistIds: ['2', '3'],
    category: 'Hair',
  },
  {
    id: '6',
    name: 'Edgy Pixie Cut',
    description: 'Modern short haircut with textured layers. Perfect for those seeking a low-maintenance, high-impact style. Includes styling tips and product recommendations.',
    image: 'https://images.unsplash.com/photo-1580089285604-285b00cdc54a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaG9ydCUyMHBpeGllJTIwaGFpcmN1dHxlbnwxfHx8fDE3NjU5MDUzNTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Cut', 'Short', 'Modern'],
    priceRange: '$70 - $120',
    duration: '60 min',
    stylistIds: ['1', '4', '5'],
    category: 'Hair',
  },
  {
    id: '7',
    name: 'Beachy Waves',
    description: 'Effortless, tousled waves perfect for everyday wear. Includes precision cut to enhance natural texture and styling session to achieve the perfect undone look.',
    image: 'https://images.unsplash.com/photo-1676665721763-6bb3496a3ec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb25nJTIwd2F2eSUyMGhhaXJ8ZW58MXx8fHwxNzY1OTA1MzU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Waves', 'Cut', 'Styling'],
    priceRange: '$85 - $140',
    duration: '75 min',
    stylistIds: ['1', '2', '4'],
    category: 'Hair',
  },
  {
    id: '8',
    name: 'Vibrant Color Transformation',
    description: 'Bold, creative color service for those who want to make a statement. Includes color consultation, application, and aftercare instructions.',
    image: 'https://images.unsplash.com/photo-1652111866883-2f1386db6a4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvcmZ1bCUyMGhhaXIlMjBkeWV8ZW58MXx8fHwxNzY1OTA1MzU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Color', 'Creative', 'Bold'],
    priceRange: '$200 - $450',
    duration: '180 min',
    stylistIds: ['3', '5'],
    category: 'Hair',
  },
  {
    id: '9',
    name: 'Luxury Gel Manicure',
    description: 'Long-lasting gel manicure with nail shaping, cuticle care, and high-shine finish. Choose from over 200 colors. Lasts up to 3 weeks.',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZWwlMjBtYW5pY3VyZSUyMG5haWxzfGVufDF8fHx8MTczNDM4NzI0MHww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Gel', 'Manicure', 'Classic'],
    priceRange: '$45 - $85',
    duration: '60 min',
    stylistIds: ['6', '7'],
    category: 'Nails',
  },
  {
    id: '10',
    name: 'French Ombre Nails',
    description: 'Elegant French ombre design with seamless gradient. Perfect for special occasions or everyday elegance. Includes nail art and top coat.',
    image: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVuY2glMjBvbWJyZSUyMG5haWxzfGVufDF8fHx8MTczNDM4NzI0MHww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Ombre', 'French', 'Elegant'],
    priceRange: '$65 - $110',
    duration: '75 min',
    stylistIds: ['6', '8'],
    category: 'Nails',
  },
  {
    id: '11',
    name: 'Artistic Nail Design',
    description: 'Custom hand-painted nail art featuring intricate designs, crystals, and 3D elements. Consultation included to create your perfect look.',
    image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3RpYyUyMG5haWwlMjBhcnR8ZW58MXx8fHwxNzM0Mzg3MjQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Nail Art', 'Creative', 'Custom'],
    priceRange: '$80 - $150',
    duration: '90 min',
    stylistIds: ['7', '8'],
    category: 'Nails',
  },
  {
    id: '12',
    name: 'Luxury Spa Pedicure',
    description: 'Indulgent spa pedicure with exfoliation, massage, and polish. Includes foot soak, callus removal, and moisturizing treatment.',
    image: 'https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWRpY3VyZSUyMHNwYXxlbnwxfHx8fDE3MzQzODcyNDB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Pedicure', 'Spa', 'Relaxing'],
    priceRange: '$55 - $95',
    duration: '60 min',
    stylistIds: ['6', '7'],
    category: 'Nails',
  },
  {
    id: '13',
    name: 'Natural Glam Makeup',
    description: 'Flawless, natural-looking makeup that enhances your features. Perfect for everyday wear, work, or casual events. Includes skin prep and setting.',
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwbWFrZXVwfGVufDF8fHx8MTczNDM4NzI0MHww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Natural', 'Everyday', 'Glam'],
    priceRange: '$70 - $120',
    duration: '60 min',
    stylistIds: ['9', '10'],
    category: 'Makeup',
  },
  {
    id: '14',
    name: 'Bridal Makeup Package',
    description: 'Complete bridal makeup experience with trial session, airbrush foundation, and long-lasting application. Includes false lashes and touch-up kit.',
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmlkYWwlMjBtYWtldXB8ZW58MXx8fHwxNzM0Mzg3MjQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Bridal', 'Airbrush', 'Formal'],
    priceRange: '$200 - $400',
    duration: '120 min',
    stylistIds: ['9', '11'],
    category: 'Makeup',
  },
  {
    id: '15',
    name: 'Glamorous Evening Makeup',
    description: 'Bold, dramatic makeup perfect for special events, parties, and nights out. Features smokey eyes, contouring, and statement lips.',
    image: 'https://images.unsplash.com/photo-1596704017254-9b121068ec31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVuaW5nJTIwbWFrZXVwfGVufDF8fHx8MTczNDM4NzI0MHww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Evening', 'Dramatic', 'Smokey'],
    priceRange: '$90 - $160',
    duration: '75 min',
    stylistIds: ['10', '11'],
    category: 'Makeup',
  },
  {
    id: '16',
    name: 'Editorial Makeup Artistry',
    description: 'Creative, fashion-forward makeup for photoshoots, runway, or special projects. Collaborative consultation to bring your vision to life.',
    image: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZGl0b3JpYWwlMjBtYWtldXB8ZW58MXx8fHwxNzM0Mzg3MjQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Editorial', 'Creative', 'Artistic'],
    priceRange: '$150 - $300',
    duration: '90 min',
    stylistIds: ['11'],
    category: 'Makeup',
  },
];

export const stylists: Stylist[] = [
  {
    id: '1',
    name: 'Sophia Martinez',
    photo: 'https://images.unsplash.com/photo-1686543972602-da0c7ea61ce2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBzdHlsaXN0JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY1ODI0OTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    business: 'Elegance Hair Studio',
    businessType: 'Salon',
    rating: 4.9,
    reviewCount: 127,
    specialties: ['Braids', 'Formal', 'Updo', 'Cut'],
    bio: '12 years of experience specializing in bridal and formal styling. Certified in advanced braiding techniques.',
    serviceCategories: ['Hair'],
  },
  {
    id: '2',
    name: 'James Chen',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    business: 'Modern Edge Salon',
    businessType: 'Salon',
    rating: 4.8,
    reviewCount: 203,
    specialties: ['Color', 'Balayage', 'Highlights'],
    bio: 'Master colorist with expertise in balayage and dimensional color. Featured in Vogue and Allure.',
    serviceCategories: ['Hair'],
  },
  {
    id: '3',
    name: 'Isabella Rose',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    business: 'Luxe Beauty Collective',
    businessType: 'Salon',
    rating: 5.0,
    reviewCount: 89,
    specialties: ['Bridal', 'Color', 'Creative'],
    bio: 'Bridal specialist and creative colorist. Known for personalized consultations and stunning results.',
    serviceCategories: ['Hair'],
  },
  {
    id: '4',
    name: 'Marcus Johnson',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    business: 'Independent Stylist',
    businessType: 'Independent',
    rating: 4.9,
    reviewCount: 156,
    specialties: ['Curly', 'Cut', 'Natural Hair'],
    bio: 'Curly hair specialist with a passion for helping clients embrace their natural texture.',
    serviceCategories: ['Hair'],
  },
  {
    id: '5',
    name: 'Aria Patel',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop',
    business: 'Color Lab Studio',
    businessType: 'Startup',
    rating: 4.7,
    reviewCount: 64,
    specialties: ['Creative', 'Color', 'Bold'],
    bio: 'Award-winning creative colorist specializing in vibrant, fashion-forward color transformations.',
    serviceCategories: ['Hair'],
  },
  {
    id: '6',
    name: 'Lily Thompson',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    business: 'Nail Artistry',
    businessType: 'Salon',
    rating: 4.8,
    reviewCount: 180,
    specialties: ['Gel', 'Ombre', 'Artistic'],
    bio: 'Expert nail technician with a passion for creating beautiful, long-lasting nail art.',
    serviceCategories: ['Nails'],
  },
  {
    id: '7',
    name: 'Ethan Lee',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    business: 'Nail Artistry',
    businessType: 'Salon',
    rating: 4.7,
    reviewCount: 150,
    specialties: ['Gel', 'Ombre', 'Artistic'],
    bio: 'Expert nail technician with a passion for creating beautiful, long-lasting nail art.',
    serviceCategories: ['Nails'],
  },
  {
    id: '8',
    name: 'Mia Johnson',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    business: 'Nail Artistry',
    businessType: 'Salon',
    rating: 4.9,
    reviewCount: 200,
    specialties: ['Gel', 'Ombre', 'Artistic'],
    bio: 'Expert nail technician with a passion for creating beautiful, long-lasting nail art.',
    serviceCategories: ['Nails'],
  },
  {
    id: '9',
    name: 'Olivia Smith',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    business: 'Makeup Artistry',
    businessType: 'Salon',
    rating: 4.8,
    reviewCount: 170,
    specialties: ['Natural', 'Glam', 'Everyday'],
    bio: 'Expert makeup artist with a passion for creating flawless, natural-looking makeup.',
    serviceCategories: ['Makeup'],
  },
  {
    id: '10',
    name: 'Daniel Kim',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    business: 'Makeup Artistry',
    businessType: 'Salon',
    rating: 4.7,
    reviewCount: 150,
    specialties: ['Natural', 'Glam', 'Everyday'],
    bio: 'Expert makeup artist with a passion for creating flawless, natural-looking makeup.',
    serviceCategories: ['Makeup'],
  },
  {
    id: '11',
    name: 'Sophie Chen',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop',
    business: 'Makeup Artistry',
    businessType: 'Salon',
    rating: 4.9,
    reviewCount: 200,
    specialties: ['Natural', 'Glam', 'Everyday'],
    bio: 'Expert makeup artist with a passion for creating flawless, natural-looking makeup.',
    serviceCategories: ['Makeup'],
  },
];

export const generateTimeSlots = (date: Date): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const hours = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
  const minutes = ['00', '30'];
  
  hours.forEach(hour => {
    minutes.forEach(minute => {
      const time = `${hour > 12 ? hour - 12 : hour}:${minute} ${hour >= 12 ? 'PM' : 'AM'}`;
      const available = Math.random() > 0.3;
      slots.push({ time, available });
    });
  });
  
  return slots;
};
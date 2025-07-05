import { IMAGES } from '../constants/images';

export interface Review {
  id: number;
  name: string;
  location: string;
  rating: number;
  review: string;
  systemSize: string;
  installDate: string;
  avatar?: string;
}

// Main reviews for homepage and general use
export const mainReviews: Review[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    location: "Brisbane, QLD",
    rating: 5,
    review: "Absolutely fantastic service from start to finish! The team was professional, knowledgeable, and completed the installation on time. Our electricity bills have dropped by 85% and the system is performing even better than expected.",
    systemSize: "6.6kW Solar System",
    installDate: "March 2024",
    avatar: IMAGES.reviewAvatars.person1
  },
  {
    id: 2,
    name: "Michael Chen",
    location: "Gold Coast, QLD",
    rating: 5,
    review: "Outstanding quality and service! The installation was seamless and the team explained everything clearly. We're now generating more power than we use and even selling back to the grid. Highly recommend!",
    systemSize: "10.5kW Solar + Battery",
    installDate: "February 2024",
    avatar: IMAGES.reviewAvatars.person2
  },
  {
    id: 3,
    name: "Emma Thompson",
    location: "Sunshine Coast, QLD",
    rating: 4.5,
    review: "Great experience with KP Solar! The consultation was thorough, pricing was competitive, and installation was quick. The system has been working perfectly for 6 months now. Very happy with our decision.",
    systemSize: "7.9kW Solar System",
    installDate: "October 2023",
    avatar: IMAGES.reviewAvatars.person3
  }
];

// Residential-specific reviews
export const residentialReviews: Review[] = [
  {
    id: 7,
    name: "Amanda Foster",
    location: "Toowoomba, QLD",
    rating: 5,
    review: "Amazing results with our residential solar system! The 6.6kW system has completely transformed our energy bills. We're saving over $200 per month and the installation was flawless.",
    systemSize: "6.6kW Residential Solar",
    installDate: "May 2024",
    avatar: IMAGES.reviewAvatars.person7
  },
  {
    id: 8,
    name: "Robert Kim",
    location: "Cairns, QLD",
    rating: 4.5,
    review: "Excellent residential solar solution! The team helped us choose the perfect system size for our family home. Installation was quick and professional. Highly recommend for any homeowner.",
    systemSize: "7.9kW Residential Solar",
    installDate: "March 2024",
    avatar: IMAGES.reviewAvatars.person8
  },
  {
    id: 9,
    name: "Jennifer Walsh",
    location: "Mackay, QLD",
    rating: 5,
    review: "Perfect residential installation! Our 10.5kW system generates more than enough power for our large family home. The quality of panels and inverter is outstanding. Great investment!",
    systemSize: "10.5kW Residential Solar",
    installDate: "February 2024",
    avatar: IMAGES.reviewAvatars.person9
  }
];

// Commercial-specific reviews
export const commercialReviews: Review[] = [
  {
    id: 10,
    name: "Mark Stevens",
    location: "Brisbane CBD, QLD",
    rating: 5,
    review: "Outstanding commercial solar installation! Our office building's energy costs have dropped by 70%. The ROI is better than projected and the system performance is excellent. Professional service throughout.",
    systemSize: "50kW Commercial Solar",
    installDate: "January 2024",
    avatar: IMAGES.reviewAvatars.person10
  },
  {
    id: 11,
    name: "Rachel Green",
    location: "Gold Coast, QLD",
    rating: 4.5,
    review: "Excellent commercial solar solution for our retail business. The system pays for itself and we're now selling excess power back to the grid. Installation was completed with minimal disruption.",
    systemSize: "30kW Commercial Solar",
    installDate: "December 2023",
    avatar: IMAGES.reviewAvatars.person11
  },
  {
    id: 12,
    name: "Tony Martinez",
    location: "Townsville, QLD",
    rating: 5,
    review: "Fantastic commercial installation! Our manufacturing facility now runs almost entirely on solar power. The team handled all permits and grid connections seamlessly. Couldn't be happier!",
    systemSize: "100kW Commercial Solar",
    installDate: "November 2023",
    avatar: IMAGES.reviewAvatars.person12
  }
];

// Battery-specific reviews
export const batteryReviews: Review[] = [
  {
    id: 13,
    name: "Sophie Chen",
    location: "Byron Bay, QLD",
    rating: 5,
    review: "The Tesla Powerwall 3 has been a game-changer! We're now completely energy independent, even during outages. The integration with our solar system is seamless and the app monitoring is fantastic.",
    systemSize: "7.9kW Solar + Tesla Powerwall 3",
    installDate: "April 2024",
    avatar: IMAGES.reviewAvatars.person1
  },
  {
    id: 14,
    name: "Andrew Thompson",
    location: "Noosa, QLD",
    rating: 4.5,
    review: "Excellent battery storage solution! Our BYD battery system stores all our excess solar power perfectly. We rarely draw from the grid now and our energy bills are almost zero.",
    systemSize: "10.5kW Solar + BYD Battery",
    installDate: "March 2024",
    avatar: IMAGES.reviewAvatars.person4
  },
  {
    id: 15,
    name: "Maria Santos",
    location: "Bundaberg, QLD",
    rating: 5,
    review: "Amazing battery performance! The Enphase IQ Battery system works flawlessly with our solar panels. We have power security and massive savings. Best investment we've made for our home!",
    systemSize: "6.6kW Solar + Enphase IQ Battery",
    installDate: "February 2024",
    avatar: IMAGES.reviewAvatars.person7
  }
];

// Get reviews by category
export const getReviewsByCategory = (category: 'main' | 'residential' | 'commercial' | 'battery'): Review[] => {
  switch (category) {
    case 'main':
      return mainReviews;
    case 'residential':
      return residentialReviews;
    case 'commercial':
      return commercialReviews;
    case 'battery':
      return batteryReviews;
    default:
      return mainReviews;
  }
};

// Get random reviews from a category
export const getRandomReviews = (category: 'main' | 'residential' | 'commercial' | 'battery', count: number = 3): Review[] => {
  const reviews = getReviewsByCategory(category);
  const shuffled = [...reviews].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
};

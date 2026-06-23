export type Platform = "Instagram" | "YouTube" | "TikTok" | "X" | "LinkedIn";

export type Niche =
  | "Fashion"
  | "Tech"
  | "Beauty"
  | "Fitness"
  | "Food"
  | "Travel"
  | "Gaming"
  | "Finance"
  | "Lifestyle";

export interface Influencer {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  cover: string;
  niche: Niche;
  platform: Platform;
  location: string;
  verified: boolean;
  followers: number;
  engagement: number; // %
  avgViews: number;
  priceFrom: number; // INR per post
  rating: number; // out of 5
  tags: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
}

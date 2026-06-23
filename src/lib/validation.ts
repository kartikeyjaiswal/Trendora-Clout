import { z } from "zod";

export const brandSchema = z.object({
  role: z.literal("brand"),
  company: z.string().min(2, "Company name is required"),
  email: z.string().email("Enter a valid work email"),
  industry: z.string().min(1, "Select an industry"),
  goal: z.string().min(1, "Select a campaign goal"),
  budget: z.string().min(1, "Select a budget range"),
  message: z.string().max(600).optional(),
});

export const creatorSchema = z.object({
  role: z.literal("creator"),
  name: z.string().min(2, "Your name is required"),
  email: z.string().email("Enter a valid email"),
  platform: z.string().min(1, "Select your main platform"),
  followers: z.string().min(1, "Select your follower range"),
  niche: z.string().min(1, "Select your niche"),
  message: z.string().max(600).optional(),
});

export type BrandForm = z.infer<typeof brandSchema>;
export type CreatorForm = z.infer<typeof creatorSchema>;

export const industries = [
  "Beauty & Skincare",
  "Fashion & Apparel",
  "Tech & SaaS",
  "Food & Beverage",
  "Health & Fitness",
  "Finance & Fintech",
  "Travel & Hospitality",
  "Gaming & Entertainment",
  "Other",
];

export const goals = [
  "Brand Awareness",
  "Product Launch",
  "Performance / Sales",
  "Community Growth",
  "Always-on Content",
];

export const budgets = [
  "Under ₹1L",
  "₹1L – ₹5L",
  "₹5L – ₹15L",
  "₹15L – ₹50L",
  "₹50L+",
];

export const platformOptions = [
  "Instagram",
  "YouTube",
  "TikTok",
  "X (Twitter)",
  "LinkedIn",
];

export const followerRanges = [
  "1K – 10K (Nano)",
  "10K – 50K (Micro)",
  "50K – 250K (Mid)",
  "250K – 1M (Macro)",
  "1M+ (Mega)",
];

export const nicheOptions = [
  "Fashion",
  "Beauty",
  "Tech",
  "Fitness",
  "Food",
  "Travel",
  "Gaming",
  "Finance",
  "Lifestyle",
];

export const contactSchema = z.object({
  name: z.string().min(2, "Your name is required"),
  email: z.string().email("Enter a valid email"),
  company: z.string().max(80).optional(),
  inquiry: z.string().min(1, "Select an inquiry type"),
  message: z
    .string()
    .min(10, "Tell us a little more (at least 10 characters)")
    .max(1000, "Keep it under 1000 characters"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const inquiryTypes = [
  "Brand collaboration",
  "Become a creator",
  "Press & media",
  "Careers",
  "General question",
];

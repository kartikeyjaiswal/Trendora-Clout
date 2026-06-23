/** Mock analytics data for the dashboard demo + home preview. */

export const reachSeries = [
  { month: "Jan", reach: 1.2, engagement: 4.1 },
  { month: "Feb", reach: 1.8, engagement: 4.6 },
  { month: "Mar", reach: 2.4, engagement: 5.2 },
  { month: "Apr", reach: 3.1, engagement: 5.0 },
  { month: "May", reach: 4.2, engagement: 6.1 },
  { month: "Jun", reach: 5.6, engagement: 6.8 },
  { month: "Jul", reach: 6.9, engagement: 7.4 },
  { month: "Aug", reach: 8.7, engagement: 7.1 },
  { month: "Sep", reach: 10.3, engagement: 8.0 },
];

export const roiSeries = [
  { name: "Fashion", roi: 412 },
  { name: "Tech", roi: 338 },
  { name: "Beauty", roi: 521 },
  { name: "Fitness", roi: 287 },
  { name: "Food", roi: 463 },
  { name: "Gaming", roi: 356 },
];

export const audienceSplit = [
  { name: "18–24", value: 34 },
  { name: "25–34", value: 41 },
  { name: "35–44", value: 17 },
  { name: "45+", value: 8 },
];

export const platformPerformance = [
  { platform: "Instagram", conversions: 4200, spend: 38 },
  { platform: "YouTube", conversions: 5100, spend: 52 },
  { platform: "TikTok", conversions: 6400, spend: 31 },
  { platform: "X", conversions: 1900, spend: 14 },
  { platform: "LinkedIn", conversions: 1200, spend: 22 },
];

export const kpis = [
  { label: "Total Reach", value: 52_400_000, display: "52.4M", delta: 18.2, positive: true },
  { label: "Campaign ROI", value: 421, display: "421%", delta: 6.4, positive: true },
  { label: "Active Creators", value: 1284, display: "1,284", delta: 9.1, positive: true },
  { label: "Conversions", value: 18_900, display: "18.9K", delta: 3.7, positive: false },
];

export const campaignTimeline = [
  { name: "Lumen — Summer Glow", status: "Live", progress: 72, creators: 14, color: "#36E3D9" },
  { name: "Northbeam — Drop 02", status: "Live", progress: 45, creators: 9, color: "#008783" },
  { name: "Crave — Monsoon Menu", status: "Scheduled", progress: 12, creators: 22, color: "#7c9cff" },
  { name: "Vault — Festive Push", status: "Draft", progress: 4, creators: 6, color: "#9ca3af" },
];

export const activityFeed = [
  { who: "Aria Mehta", action: "accepted the brief for", target: "Lumen — Summer Glow", time: "2m" },
  { who: "Northbeam", action: "approved deliverables from", target: "Kabir Rao", time: "26m" },
  { who: "Anaya Reddy", action: "posted a Reel for", target: "Crave — Monsoon Menu", time: "1h" },
  { who: "System", action: "flagged 2 suspicious accounts in", target: "Vault — Festive Push", time: "3h" },
  { who: "Meera Iyer", action: "submitted analytics for", target: "Northbeam — Drop 02", time: "5h" },
];

export const notifications = [
  { title: "Payout released", body: "₹2.4L disbursed to 14 creators", tone: "teal" as const },
  { title: "ROI milestone", body: "Lumen campaign crossed 400% ROI", tone: "teal" as const },
  { title: "New match", body: "6 creators matched to your brief", tone: "default" as const },
];

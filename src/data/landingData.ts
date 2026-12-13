export const APP_URL = 'https://findmykol-eight.vercel.app/';

export type SocialPlatform = 'Instagram' | 'TikTok' | 'YouTube';

export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  metricHint: string;
  iconName:
    | 'search'
    | 'barChart'
    | 'messageHeart'
    | 'shieldCheck'
    | 'gitCompare'
    | 'calendarCheck';
}

export interface DemoKolProfile {
  id: string;
  dataStatus: 'DEMO DATA' | 'DATA UNAVAILABLE';
  displayName: string;
  verifiedUsername: string | null;
  hasPhotoPlaceholder: boolean;
  avatarInitials: string;
  avatarTint: string;
  platform: SocialPlatform;
  niche: string;
  country: string;
  followers: string;
  engagementRate: string;
  estimatedRateCard: string;
  audienceHealthLabel: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  detail: string;
}

export const FEATURES_LIST: FeatureItem[] = [
  {
    id: 'discovery',
    number: '01',
    title: 'KOL Discovery',
    description:
      'Find relevant KOLs filtered by social platform, content niche, country, follower tier, and engagement rate.',
    metricHint: 'Multi-criteria filtering',
    iconName: 'search',
  },
  {
    id: 'analytics',
    number: '02',
    title: 'Performance Analytics',
    description:
      'Analyze influencer performance through clear historical reach, growth curves, and engagement consistency charts.',
    metricHint: 'Statistical breakdowns',
    iconName: 'barChart',
  },
  {
    id: 'sentiment',
    number: '03',
    title: 'Sentiment Analysis',
    description:
      'Gauge how audiences respond to a creator’s recent posts across positive, neutral, and critical comment patterns.',
    metricHint: 'Audience tone signals',
    iconName: 'messageHeart',
  },
  {
    id: 'fake-detection',
    number: '04',
    title: 'Fake Audience Detection',
    description:
      'Identify irregular follower spikes and inorganic engagement patterns before allocating campaign budget.',
    metricHint: 'Authenticity screening',
    iconName: 'shieldCheck',
  },
  {
    id: 'comparison',
    number: '05',
    title: 'KOL Comparison & Shortlist',
    description:
      'Compare shortlisted creators side by side, review rate card benchmarks, and organize potential partners.',
    metricHint: 'Side-by-side rate cards',
    iconName: 'gitCompare',
  },
  {
    id: 'monitoring',
    number: '06',
    title: 'Campaign Monitoring',
    description:
      'Coordinate active collaborations, track content deliverables, and monitor campaign progress in one workspace.',
    metricHint: 'End-to-end tracking',
    iconName: 'calendarCheck',
  },
];

export const DEMO_KOL_PROFILES: DemoKolProfile[] = [
  {
    id: 'demo-kol-01',
    dataStatus: 'DEMO DATA',
    displayName: 'Demo Creator — Eco Living',
    verifiedUsername: '@demo_ecovoice',
    hasPhotoPlaceholder: true,
    avatarInitials: 'EL',
    avatarTint: '#DCE4CE',
    platform: 'Instagram',
    niche: 'Sustainable Lifestyle',
    country: 'Indonesia',
    followers: '148.5K',
    engagementRate: '4.8%',
    estimatedRateCard: 'IDR 6.5M / post',
    audienceHealthLabel: 'Consistent organic reach (Demo)',
  },
  {
    id: 'demo-kol-02',
    dataStatus: 'DEMO DATA',
    displayName: 'Demo Creator — Everyday Tech',
    verifiedUsername: '@demo_techdesk',
    hasPhotoPlaceholder: true,
    avatarInitials: 'ET',
    avatarTint: '#D6E2E5',
    platform: 'YouTube',
    niche: 'Consumer Tech & Desk',
    country: 'Singapore',
    followers: '312.0K',
    engagementRate: '5.4%',
    estimatedRateCard: 'SGD 1,800 / video',
    audienceHealthLabel: 'High watch-time retention (Demo)',
  },
  {
    id: 'demo-kol-03',
    dataStatus: 'DEMO DATA',
    displayName: 'Demo Creator — Home Culinary',
    verifiedUsername: '@demo_kitchennotes',
    hasPhotoPlaceholder: true,
    avatarInitials: 'HC',
    avatarTint: '#ECE6CF',
    platform: 'TikTok',
    niche: 'Culinary & Home',
    country: 'Malaysia',
    followers: '224.0K',
    engagementRate: '6.3%',
    estimatedRateCard: 'MYR 3,200 / reel',
    audienceHealthLabel: 'Active comment community (Demo)',
  },
  {
    id: 'demo-kol-04',
    dataStatus: 'DEMO DATA',
    displayName: 'Demo Creator — Mindful Fitness',
    verifiedUsername: null,
    hasPhotoPlaceholder: false,
    avatarInitials: 'MF',
    avatarTint: '#E4E6DC',
    platform: 'Instagram',
    niche: 'Wellness & Running',
    country: 'Indonesia',
    followers: 'DATA UNAVAILABLE',
    engagementRate: 'DATA UNAVAILABLE',
    estimatedRateCard: 'DATA UNAVAILABLE',
    audienceHealthLabel: 'Profile pending verification',
  },
  {
    id: 'demo-kol-05',
    dataStatus: 'DEMO DATA',
    displayName: 'Demo Creator — Clean Beauty',
    verifiedUsername: '@demo_botanicalskin',
    hasPhotoPlaceholder: true,
    avatarInitials: 'CB',
    avatarTint: '#E0E7D7',
    platform: 'TikTok',
    niche: 'Skincare & Routines',
    country: 'Thailand',
    followers: '189.2K',
    engagementRate: '5.1%',
    estimatedRateCard: 'THB 18,500 / clip',
    audienceHealthLabel: 'Steady follower growth (Demo)',
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    title: 'Discover',
    description:
      'Search and filter KOLs by platform, niche, audience location, and engagement benchmarks tailored to your campaign brief.',
    detail: 'Structured creator matching across Instagram, TikTok, and YouTube.',
  },
  {
    step: '02',
    title: 'Evaluate',
    description:
      'Review performance charts, audience sentiment, authenticity signals, and rate cards side by side before reaching out.',
    detail: 'Compare shortlisted candidates with transparent metrics.',
  },
  {
    step: '03',
    title: 'Collaborate',
    description:
      'Connect with selected creators, organize deliverables, and monitor campaign progress from first brief to final report.',
    detail: 'Keep every partnership milestone aligned in one place.',
  },
];

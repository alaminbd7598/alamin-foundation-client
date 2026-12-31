import type { EventType } from '@/types/event';

export const COMMUNITY_IMAGES = {
  winterDrive: '/images/winter-drive.jpg',
  treePlantation: '/images/tree-plantation.jpg',
  lakeCleanup: '/images/lake-cleanup.jpg',
  medicalCamp: '/images/medical-camp.jpg',
  foodRelief: '/images/food-relief.jpg',
};

export const PRESET_THUMBNAILS = [
  { label: 'Winter Clothes', url: COMMUNITY_IMAGES.winterDrive },
  { label: 'Blanket Relief', url: COMMUNITY_IMAGES.foodRelief },
  { label: 'Cleanup', url: COMMUNITY_IMAGES.lakeCleanup },
  { label: 'Tree Plantation', url: COMMUNITY_IMAGES.treePlantation },
  { label: 'Health Camp', url: COMMUNITY_IMAGES.medicalCamp },
];

export const HERO_ACTIVITIES: {
  type: EventType;
  title: string;
  location: string;
  image: string;
}[] = [
  {
    type: 'Winter Relief',
    title: 'Winter Clothes & Blanket Distribution Drive',
    location: 'Mirpur 10, Dhaka',
    image: COMMUNITY_IMAGES.winterDrive,
  },
  {
    type: 'Plantation',
    title: 'Urban Sapling & Roadside Tree Plantation',
    location: 'Sector 7, Uttara, Dhaka',
    image: COMMUNITY_IMAGES.treePlantation,
  },
  {
    type: 'Cleanup',
    title: 'Dhanmondi Lake & Walkway Plastic Clean-Up',
    location: 'Dhanmondi Lake, Dhaka',
    image: COMMUNITY_IMAGES.lakeCleanup,
  },
  {
    type: 'Health Camp',
    title: 'Community Free Medical & Eye Screening Camp',
    location: 'Korail, Banani, Dhaka',
    image: COMMUNITY_IMAGES.medicalCamp,
  },
];

export const GALLERY_ITEMS = [
  {
    impact: 'Warmth for families',
    title: 'Winter Clothes Drive',
    location: 'Mirpur 10, Dhaka',
    image: COMMUNITY_IMAGES.winterDrive,
  },
  {
    impact: 'Care for the elderly',
    title: 'Night Blanket Relief',
    location: 'Mohammadpur, Dhaka',
    image: COMMUNITY_IMAGES.foodRelief,
  },
  {
    impact: 'Plastic-free water',
    title: 'Dhanmondi Lake Clean-up',
    location: 'Dhanmondi, Dhaka',
    image: COMMUNITY_IMAGES.lakeCleanup,
  },
  {
    impact: 'Saplings for greener Dhaka',
    title: 'Urban Tree Plantation',
    location: 'Uttara, Dhaka',
    image: COMMUNITY_IMAGES.treePlantation,
  },
  {
    impact: 'Fresh meals for daily earners',
    title: 'Community Food Relief',
    location: 'Old Dhaka',
    image: COMMUNITY_IMAGES.foodRelief,
  },
  {
    impact: 'Healthcare for families',
    title: 'Free Health & Eye Camp',
    location: 'Banani, Dhaka',
    image: COMMUNITY_IMAGES.medicalCamp,
  },
];

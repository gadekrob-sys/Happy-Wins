import { Win, Achievement, Product } from './types';

export const MOCK_WINS: Win[] = [
  {
    id: '1',
    title: 'Morning Run',
    description: 'Completed a solo 5.2km run through the park.',
    date: '2024-02-21T07:15:00',
    category: 'Wellness',
    feeling: 'Joyful',
  },
  {
    id: '2',
    title: 'Code Refactor',
    description: 'Successfully refactored the complex state management logic.',
    date: '2024-02-20T14:30:00',
    category: 'Technical',
    feeling: 'Proud',
  }
];

export const MOCK_ACHIEVEMENTS: Achievement[] = [
  { id: '1', title: '7-Day Streak', description: 'Log a win for 7 consecutive days', icon: 'bolt', unlocked: true },
  { id: '2', title: 'First Win', description: 'Log your very first win', icon: 'trophy', unlocked: true },
  { id: '3', title: 'Early Bird', description: 'Log a win before 8 AM', icon: 'wb_sunny', unlocked: true },
  { id: '4', title: 'Profile Pro', description: 'Complete your profile setup', icon: 'person_check', unlocked: true },
  { id: '5', title: 'Monthly Master', description: 'Log 30 wins in a month', icon: 'calendar_month', unlocked: false },
  { id: '6', title: 'Century Club', description: 'Reach 100 total wins', icon: 'filter_tilt_shift', unlocked: false },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Sunshine Stickers Pack',
    price: 4.99,
    description: '50+ Hand-drawn digital stickers for your journal.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAi3vdp1K7c_HVvUyzlFWN7GwKPv2RGROXnk-pez9HkQ9blyXNkC284-Zhb8CVWe1zb95d6EPnKJPSb-qrGctnRl5f4T99cl-Fyj6PRotCoxH9S5qqDyZNrPnx3283P0pK96IL1cAN0G3ctJjZjWxexXGhzDLnuK9Wrei8argiXwf5RHvEPiKHFAMDbWOUuNSQpVc5pYPx6k0S72q6X16-D9c0unxMjFCeGOZjsDBQ4avjSvpi38SJVNSWjATBnMo2xrahvP8mWzmE',
    category: 'Digital Stickers',
  },
  {
    id: '2',
    name: 'Minimalist Daily Journal',
    price: 12.50,
    description: 'Interlinked PDF with daily, weekly, and monthly views.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwy5i5RHGrJ4xbKczf9qdWgqh4vmLYUmuPzKd_TtEM1O00CvV_t5Go2TjQiEVUXNP_5jJdqgz5JD_nvdIqpY5lLIYdyB1gbH2C-GGjL52fi-fxEtjum8u-iJlk8lrP63vA_Cys0cbjr6fGNLHyYpWvA6fgt17joG-j6czSLcmvzmnLsQvR2geibjvx6yaB5wD7QK2T_4csfz5RfyqcMQZUgzK4QARUSd6Mp79zRz9rtHkKD_ZHbDL4MeWsodtkf4LOEhCy6_Jku9Y',
    category: 'Journals',
  },
  {
    id: '3',
    name: 'The Ultimate Win Kit',
    price: 24.99,
    description: 'The complete bundle: Stickers, Journals, and 30 templates.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBu0ehqadbbtMr2iVKiYN1L5DqR9W1RNorXJwjlyhuYNmysjh8E-J9ee8LKuQYnlBslCM-U7MW4YaXrlkhpHfe9pft0vs6s6cPJBo4BY6DwKJs1dRaEJdxAVg41tFar2KzW7B9oqLDpF9owLc_eUPbADw_p2kobW7op6or2dzXzH_ea1NzUWnsPw6mXmzgN5EjQu905wmi_-MJmGRmm7UoZlRHbinnvYPgg6ZuhJVBw2Vm3D7GuzK3lot-4cZ8tP2UATCsh5yqEEt0',
    category: 'Kits',
  }
];

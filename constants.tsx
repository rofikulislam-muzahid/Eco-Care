import { 
  Droplets, 
  Bug, 
  Facebook, 
  Instagram, 
  Youtube, 
  MapPin, 
  Mail, 
  Phone, 
  MessageCircle,
  ShieldCheck,
  Zap,
  Leaf
} from 'lucide-react';
import { NavItem, ServiceItem, SocialLink, ContactInfo } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'water-tank',
    titleEn: 'Water Tank Cleaning',
    descBn: 'বাড়ির নিচের রিজার্ভ এবং ছাদের উপরের পানির ট্যাংক আধুনিক প্রযুক্তিতে পরিষ্কার করা হয়।',
    Icon: Droplets,
  },
  {
    id: 'pest-control',
    titleEn: 'Pest Control Service',
    descBn: 'উঁইপোকা, ছারপোকা, তেলাপোকা এবং ইঁদুর দমনে কার্যকরী সল্যুশন।',
    Icon: Bug,
  },
  {
    id: 'disinfection',
    titleEn: 'Disinfection Service',
    descBn: 'জীবাণু ও ভাইরাস মুক্ত রাখতে আপনার অফিস বা বাসা স্যানিটাইজ করুন।',
    Icon: ShieldCheck,
  }
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'Facebook',
    url: 'https://www.facebook.com/ecocareservicesbd',
    Icon: Facebook,
  },
  {
    platform: 'Instagram',
    url: 'https://www.instagram.com/eco_care_services_bd',
    Icon: Instagram,
  },
  {
    platform: 'YouTube',
    url: 'https://www.youtube.com/@ecocareservice',
    Icon: Youtube,
  },
];

export const CONTACT_INFO: ContactInfo = {
  address: '3E, RBL ALI BHABAN, AMAN ULLAH ROAD, PAHARTALI, FIROJSHAH, Chittagong',
  email: 'ecocareservicesbd@gmail.com',
  phone: '01707830019',
  whatsapp: '8801619550221', // Format for API
};

export const FEATURES = [
    {
        title: "Eco Friendly",
        desc: "Safe for kids and pets",
        icon: Leaf
    },
    {
        title: "Fast Service",
        desc: "Same day availability",
        icon: Zap
    },
    {
        title: "Expert Team",
        desc: "Trained professionals",
        icon: ShieldCheck
    }
];

export const QUOTE = {
    text: "As we serve others, we are working on ourselves; Every act, every word, every gesture of genuine compassion naturally nourishes our own hearts as well.",
    author: "Eco Care Philosophy"
};
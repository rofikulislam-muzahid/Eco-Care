import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  titleEn: string;
  descBn: string;
  Icon: LucideIcon;
}

export interface SocialLink {
  platform: string;
  url: string;
  Icon: LucideIcon;
}

export interface ContactInfo {
  address: string;
  email: string;
  phone: string;
  whatsapp: string;
}
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: Date;
  sources?: string[];
  isPending?: boolean;
}

export interface PricingPlan {
  name: string;
  price: number | string;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  ctaText: string;
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface ShowcaseTab {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  metrics: { label: string; value: string; trend?: string }[];
}

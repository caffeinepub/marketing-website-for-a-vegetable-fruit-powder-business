import { Leaf, Award, Users, Heart, LucideIcon } from 'lucide-react';

export interface ValueCard {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface AboutContent {
  title: string;
  subtitle: string;
  story: {
    paragraph1: string;
    paragraph2: string;
  };
  values: ValueCard[];
}

export const aboutContent: AboutContent = {
  title: "About Nature's Blend",
  subtitle: "We're passionate about bringing the power of whole foods to your daily routine.",
  story: {
    paragraph1:
      'Founded with a simple mission: to make premium nutrition accessible to everyone. We carefully select the finest organic fruits and vegetables, then gently process them into convenient powders that retain all their natural goodness.',
    paragraph2:
      'Each product is crafted with care, from farm to package, ensuring you receive the highest quality nutrition nature has to offer. No fillers, no artificial ingredients—just pure, wholesome food.',
  },
  values: [
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'We partner with organic farms committed to sustainable practices.',
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'Every batch is tested to ensure the highest standards of purity.',
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Supporting local farmers and building healthier communities.',
    },
    {
      icon: Heart,
      title: 'Wellness',
      description: 'Dedicated to helping you achieve your health and wellness goals.',
    },
  ],
};

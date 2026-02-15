import Section from './Section';
import { Leaf, Award, Users, Heart } from 'lucide-react';

export default function AboutSection() {
  const values = [
    {
      icon: Leaf,
      title: 'Sustainability',
      description: 'We partner with organic farms committed to sustainable practices.'
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'Every batch is tested to ensure the highest standards of purity.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'Supporting local farmers and building healthier communities.'
    },
    {
      icon: Heart,
      title: 'Wellness',
      description: 'Dedicated to helping you achieve your health and wellness goals.'
    }
  ];

  return (
    <Section
      id="about"
      title="About PureHarvest"
      subtitle="We're passionate about bringing the power of whole foods to your daily routine."
      className="bg-muted/30"
    >
      <div className="max-w-3xl mx-auto mb-12">
        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
          Founded with a simple mission: to make premium nutrition accessible to everyone. 
          We carefully select the finest organic fruits and vegetables, then gently process 
          them into convenient powders that retain all their natural goodness.
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Each product is crafted with care, from farm to package, ensuring you receive 
          the highest quality nutrition nature has to offer. No fillers, no artificial 
          ingredients—just pure, wholesome food.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {values.map((value, index) => {
          const Icon = value.icon;
          return (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-card hover:shadow-md transition-shadow"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-brand-accent/10 mb-4">
                <Icon className="h-7 w-7 text-brand-accent" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
              <p className="text-sm text-muted-foreground">{value.description}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

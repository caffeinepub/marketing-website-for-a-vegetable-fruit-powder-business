import Section from './Section';
import { aboutContent } from '@/data/about';

export default function AboutSection() {
  return (
    <Section
      id="about"
      title={aboutContent.title}
      subtitle={aboutContent.subtitle}
      className="bg-muted/30"
    >
      <div className="max-w-3xl mx-auto mb-12">
        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
          {aboutContent.story.paragraph1}
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed">
          {aboutContent.story.paragraph2}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {aboutContent.values.map((value, index) => {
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

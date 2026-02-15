import { Leaf, Sparkles, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/hero-banner.dim_1600x800.png"
          alt="Fresh organic fruits and vegetables"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-6">
            <Leaf className="h-6 w-6 text-brand-accent" />
            <span className="text-brand-accent font-semibold tracking-wide uppercase text-sm">
              100% Natural & Organic
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Pure Nutrition
            <span className="block text-brand-primary">From Nature</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
            Transform your health with our premium vegetable and fruit powders. 
            Packed with vitamins, minerals, and antioxidants—nature's goodness 
            in every scoop.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button
              size="lg"
              className="bg-brand-primary hover:bg-brand-primary/90 text-white"
              onClick={() => scrollToSection('products')}
            >
              Explore Products
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-brand-primary text-brand-primary hover:bg-brand-primary/10"
              onClick={() => scrollToSection('contact')}
            >
              Get in Touch
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-brand-accent/10">
                <Sparkles className="h-5 w-5 text-brand-accent" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Premium Quality</h3>
                <p className="text-sm text-muted-foreground">
                  Carefully sourced ingredients
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-brand-accent/10">
                <Leaf className="h-5 w-5 text-brand-accent" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">100% Natural</h3>
                <p className="text-sm text-muted-foreground">
                  No artificial additives
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-brand-accent/10">
                <Heart className="h-5 w-5 text-brand-accent" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Health First</h3>
                <p className="text-sm text-muted-foreground">
                  Nutrient-rich formulas
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

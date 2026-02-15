import { useState } from 'react';
import Section from './Section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react';
import { useContactForm } from '@/hooks/useContactForm';

export default function ContactSection() {
  const { formData, errors, isSubmitting, isSuccess, handleChange, handleSubmit, reset } =
    useContactForm();

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'arvinduzumaki3@gmail.com',
      href: 'mailto:arvinduzumaki3@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+917082558927',
      href: 'tel:+917082558927'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Mahendergarh, Haryana, India',
      href: null
    }
  ];

  return (
    <Section
      id="contact"
      title="Get in Touch"
      subtitle="Have questions about our products? We'd love to hear from you."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Contact Info */}
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-semibold mb-4">Contact Information</h3>
            <p className="text-muted-foreground mb-6">
              Reach out to us through any of these channels. We typically respond 
              within 24 hours.
            </p>
          </div>

          <div className="space-y-4">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              const content = (
                <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="p-2 rounded-lg bg-brand-accent/10">
                    <Icon className="h-5 w-5 text-brand-accent" />
                  </div>
                  <div>
                    <p className="font-medium mb-1">{info.label}</p>
                    <p className="text-muted-foreground">{info.value}</p>
                  </div>
                </div>
              );

              return info.href ? (
                <a key={index} href={info.href}>
                  {content}
                </a>
              ) : (
                <div key={index}>{content}</div>
              );
            })}
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className={errors.name ? 'border-destructive' : ''}
              />
              {errors.name && (
                <p className="text-sm text-destructive">{errors.name}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className={errors.email ? 'border-destructive' : ''}
              />
              {errors.email && (
                <p className="text-sm text-destructive">{errors.email}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Message *</Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us how we can help..."
                rows={5}
                className={errors.message ? 'border-destructive' : ''}
              />
              {errors.message && (
                <p className="text-sm text-destructive">{errors.message}</p>
              )}
            </div>

            {isSuccess && (
              <Alert className="bg-brand-accent/10 border-brand-accent">
                <CheckCircle2 className="h-4 w-4 text-brand-accent" />
                <AlertDescription className="text-brand-accent">
                  Thank you for your message! We'll get back to you soon.
                </AlertDescription>
              </Alert>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full bg-brand-primary hover:bg-brand-primary/90"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </Button>
          </form>
        </div>
      </div>
    </Section>
  );
}

import { Card, CardContent } from './ui/card';
import { Shield, Search, Users, Star } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: "Verified Properties",
    description: "All listings are verified for safety and authenticity",
    color: "bg-pink-500"
  },
  {
    icon: Search,
    title: "Transparent Pricing",
    description: "No hidden fees, clear pricing for all amenities",
    color: "bg-pink-500"
  },
  {
    icon: Users,
    title: "Trusted Hosts",
    description: "Connect with verified, responsive property owners",
    color: "bg-pink-500"
  },
  {
    icon: Star,
    title: "Easy Booking",
    description: "Simple process to find and secure your accommodation",
    color: "bg-pink-500"
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl mb-4">Why Choose LookAroundPG?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We make finding the perfect PG accommodation simple, safe, and reliable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-6">
                  <div className={`${feature.color} w-16 h-16 rounded-full flex items-center justify-center`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                </div>
                <h3 className="mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
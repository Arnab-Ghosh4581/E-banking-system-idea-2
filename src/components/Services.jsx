import { CreditCard, PiggyBank, TrendingUp, Smartphone, Shield, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Services = () => {
  const services = [
    {
      icon: CreditCard,
      title: "Smart Checking",
      description: "No monthly fees, unlimited transactions, and cashback rewards on everyday purchases.",
      features: ["No minimum balance", "Free ATM withdrawals", "2% cashback on purchases"]
    },
    {
      icon: PiggyBank,
      title: "High-Yield Savings",
      description: "Grow your money with competitive interest rates and automated saving tools.",
      features: ["4.5% APY", "No fees", "Automatic transfers"]
    },
    {
      icon: TrendingUp,
      title: "Investment Planning",
      description: "Build wealth with our expert-guided investment platform and personalized advice.",
      features: ["Expert guidance", "Low fees", "Diversified portfolios"]
    },
    {
      icon: Smartphone,
      title: "Mobile Banking",
      description: "Bank anywhere, anytime with our award-winning mobile app and digital tools.",
      features: ["Instant transfers", "Bill pay", "Account alerts"]
    },
    {
      icon: Shield,
      title: "Security First",
      description: "Your money and data are protected with bank-grade security and fraud monitoring.",
      features: ["256-bit encryption", "Fraud alerts", "Biometric login"]
    },
    {
      icon: Users,
      title: "Personal Support",
      description: "Get help when you need it with 24/7 customer support and local advisors.",
      features: ["24/7 support", "Local branches", "Financial advisors"]
    }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Banking Services Designed for You
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From everyday banking to long-term investments, we provide comprehensive financial solutions.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card/80 backdrop-blur-sm border-border/50">
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </div>
                <p className="text-muted-foreground">{service.description}</p>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-2 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Button size="lg" variant="banking">
            Open Your Account Today
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Award, TrendingUp } from "lucide-react";
import bankingHero from "@/assets/banking-hero.jpg";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-primary-light/5">
      <div className="container mx-auto px-4 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
                Your Financial Future
                <span className="block text-primary">Starts Here</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg">
                Experience banking that adapts to your life. Secure, innovative, and designed for your success.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" variant="banking" className="group">
                Open Account Today
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
            
            <div className="grid grid-cols-3 gap-8 pt-8">
              <div className="flex items-center gap-3">
                <Shield className="h-8 w-8 text-primary" />
                <div>
                  <div className="font-semibold text-foreground">Bank-Grade Security</div>
                  <div className="text-sm text-muted-foreground">256-bit encryption</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Award className="h-8 w-8 text-primary" />
                <div>
                  <div className="font-semibold text-foreground">Award Winning</div>
                  <div className="text-sm text-muted-foreground">Best Digital Bank 2024</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-primary" />
                <div>
                  <div className="font-semibold text-foreground">High Returns</div>
                  <div className="text-sm text-muted-foreground">Up to 4.5% APY</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={bankingHero}
                alt="Modern banking interface"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
            </div>
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary-light/20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-8 -left-8 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
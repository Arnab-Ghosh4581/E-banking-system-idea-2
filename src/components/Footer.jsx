import { Shield, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const footerLinks = {
    "Products": ["Checking Accounts", "Savings Accounts", "Credit Cards", "Loans", "Mortgages", "Investment"],
    "Support": ["Help Center", "Contact Us", "Security", "Privacy Policy", "Terms of Service", "Accessibility"],
    "Company": ["About Us", "Careers", "Press", "Investor Relations", "Community", "Blog"],
    "Resources": ["Financial Education", "Calculators", "Market Insights", "Mobile App", "Online Banking", "ATM Locator"]
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">SecureBank</span>
            </div>
            <p className="text-muted-foreground mb-6">
              Your trusted partner in financial growth and security. Banking made simple, secure, and accessible.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>1-800-SECURE (732-873)</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>support@securebank.com</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Nationwide branches</span>
              </div>
            </div>
          </div>
          
          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold text-foreground mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link, index) => (
                  <li key={index}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-muted-foreground">
              © 2024 SecureBank. All rights reserved. FDIC Insured. Equal Housing Lender.
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <span>Member FDIC</span>
              <span>Equal Housing Opportunity</span>
              <span>NMLS #123456</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
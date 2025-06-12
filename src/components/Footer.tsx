
import React from 'react';
import { Heart, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-muted/30 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col items-center text-center space-y-6">
          {/* Logo/Name */}
          <div className="text-2xl font-bold">
            Uttam<span className="text-blue-500">.</span>
          </div>
          
          {/* Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            {['Home', 'About', 'Portfolio', 'Services', 'Contact'].map((link) => (
              <button
                key={link}
                onClick={() => {
                  const element = document.querySelector(`#${link.toLowerCase()}`);
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {link}
              </button>
            ))}
          </div>
          
          {/* Description */}
          <p className="text-muted-foreground max-w-md leading-relaxed">
            Flutter Developer crafting seamless cross-platform experiences with passion for innovation and excellence.
          </p>
          
          {/* Divider */}
          <div className="w-full max-w-xs h-px bg-border"></div>
          
          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>© {currentYear} Uttam Dhameshiya. Made with</span>
            <div className="flex items-center gap-1">
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span>and lots of code</span>
            </div>
          </div>
          
          {/* Back to Top Button */}
          <Button
            onClick={scrollToTop}
            variant="outline"
            size="sm"
            className="group hover:bg-primary hover:text-primary-foreground transition-all"
          >
            <ArrowUp className="h-4 w-4 mr-2 group-hover:-translate-y-1 transition-transform" />
            Back to Top
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

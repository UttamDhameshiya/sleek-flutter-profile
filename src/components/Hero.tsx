
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  const scrollToPortfolio = () => {
    const element = document.querySelector('#portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-purple-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-teal-500/20 rounded-full blur-xl animate-pulse delay-2000"></div>
        <div className="absolute bottom-40 right-10 w-16 h-16 bg-orange-500/20 rounded-full blur-xl animate-pulse delay-500"></div>
      </div>

      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Content */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center px-4 py-2 bg-blue-500/10 rounded-full text-blue-500 text-sm font-medium mb-4">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
              Available for new projects
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
              Hello, I'm{' '}
              <span className="bg-gradient-to-r from-blue-500 to-teal-500 bg-clip-text text-transparent">
                Uttam Dhameshiya
              </span>
            </h1>
            
            <div className="text-xl lg:text-2xl text-muted-foreground space-y-2">
              <p>Flutter Developer | App Architect | UI/UX Enthusiast</p>
              <p className="text-lg">Crafting seamless cross-platform experiences</p>
            </div>
            
            <p className="text-lg text-muted-foreground max-w-xl">
              Experienced Flutter developer with 1.5 years of expertise in building complex mobile apps, 
              web applications, and desktop solutions with live APIs, payment gateways, and real-time features.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button 
                onClick={scrollToPortfolio}
                size="lg" 
                className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white group"
              >
                Explore My Work
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                onClick={scrollToContact}
                variant="outline" 
                size="lg"
                className="border-2 hover:bg-muted"
              >
                <Download className="mr-2 h-4 w-4" />
                Hire Me
              </Button>
            </div>
          </div>

          {/* Profile Image with Floating Elements */}
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Main Profile Container */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                {/* Profile Image */}
                <div className="absolute inset-4 rounded-3xl bg-gradient-to-r from-blue-500 to-teal-500 p-1">
                  <div className="w-full h-full rounded-3xl bg-muted flex items-center justify-center text-6xl font-bold text-muted-foreground">
                    UD
                  </div>
                </div>
                
                {/* Floating Badge - Developer */}
                <div className="absolute -top-4 -left-4 bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-medium animate-bounce">
                  Developer
                </div>
                
                {/* Floating Badge - Flutter */}
                <div className="absolute top-8 -right-8 bg-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium animate-pulse">
                  Flutter Expert
                </div>
                
                {/* Floating Badge - UI/UX */}
                <div className="absolute -bottom-4 -right-4 bg-teal-500 text-white px-4 py-2 rounded-full text-sm font-medium animate-bounce delay-1000">
                  UI/UX Designer
                </div>
                
                {/* Stats Circles */}
                <div className="absolute -left-8 bottom-20 bg-card border border-border rounded-full p-4 shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">1.5+</div>
                    <div className="text-xs text-muted-foreground">Years Exp</div>
                  </div>
                </div>
                
                <div className="absolute -right-8 top-32 bg-card border border-border rounded-full p-4 shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">50+</div>
                    <div className="text-xs text-muted-foreground">Projects</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

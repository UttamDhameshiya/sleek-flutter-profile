
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Download, Sparkles, Code, Palette } from 'lucide-react';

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
      {/* Enhanced Background with Gradient Mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-purple-50/30 to-teal-50/50 dark:from-blue-950/20 dark:via-purple-950/10 dark:to-teal-950/20"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-gradient-to-r from-teal-400/20 to-blue-400/20 rounded-full blur-2xl animate-pulse delay-2000"></div>
        <div className="absolute bottom-40 right-10 w-24 h-24 bg-gradient-to-r from-orange-400/20 to-red-400/20 rounded-full blur-xl animate-pulse delay-500"></div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-1/4 left-1/4 w-6 h-6 border-2 border-blue-300/40 rotate-45 animate-bounce delay-700"></div>
        <div className="absolute top-3/4 right-1/4 w-4 h-4 bg-purple-300/40 rounded-full animate-bounce delay-1500"></div>
        <div className="absolute top-1/2 left-1/6 w-8 h-8 border-2 border-teal-300/40 rounded-full animate-pulse delay-300"></div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* Enhanced Content Section */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            {/* Status Badge with Animation */}
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 backdrop-blur-sm border border-emerald-200/20 dark:border-emerald-700/30 rounded-full text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-4 animate-fade-in">
              <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
              Available for exciting projects
            </div>
            
            {/* Enhanced Typography */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
                <span className="block text-foreground/90 mb-2">Hello, I'm</span>
                <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent animate-fade-in delay-300">
                  Uttam Dhameshiya
                </span>
              </h1>
              
              <div className="text-xl lg:text-3xl space-y-3 animate-fade-in delay-500">
                <p className="text-muted-foreground font-medium">
                  <span className="text-foreground">Flutter Developer</span> • 
                  <span className="text-foreground"> App Architect</span> • 
                  <span className="text-foreground"> UI/UX Enthusiast</span>
                </p>
                <p className="text-lg lg:text-xl text-blue-600 dark:text-blue-400 font-medium">
                  Crafting seamless cross-platform experiences
                </p>
              </div>
            </div>
            
            {/* Enhanced Description */}
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed animate-fade-in delay-700">
              Experienced Flutter developer with <span className="text-foreground font-semibold">1.5 years</span> of expertise in building 
              complex mobile apps, web applications, and desktop solutions with live APIs, payment gateways, and real-time features.
            </p>
            
            {/* Skills Preview */}
            <div className="flex flex-wrap gap-3 animate-fade-in delay-900">
              {[
                { icon: Code, label: 'Flutter' },
                { icon: Palette, label: 'UI/UX' },
                { icon: Sparkles, label: 'Innovation' }
              ].map((skill, index) => (
                <div key={skill.label} className="flex items-center gap-2 px-4 py-2 bg-muted/50 backdrop-blur-sm rounded-full border border-border/50">
                  <skill.icon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium">{skill.label}</span>
                </div>
              ))}
            </div>
            
            {/* Enhanced Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 animate-fade-in delay-1000">
              <Button 
                onClick={scrollToPortfolio}
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 group h-12 px-8"
              >
                <Sparkles className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform" />
                Explore My Work
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                onClick={scrollToContact}
                variant="outline" 
                size="lg"
                className="border-2 hover:bg-muted/50 backdrop-blur-sm h-12 px-8 hover:scale-105 transition-all duration-300"
              >
                <Download className="mr-2 h-4 w-4" />
                Hire Me
              </Button>
            </div>
          </div>

          {/* Enhanced Profile Section */}
          <div className="flex-1 flex justify-center lg:justify-end animate-fade-in delay-1200">
            <div className="relative">
              {/* Main Profile Container with Glass Effect */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                {/* Glassmorphism Profile Card */}
                <div className="absolute inset-4 rounded-3xl bg-gradient-to-br from-white/20 to-white/5 dark:from-gray-800/20 dark:to-gray-900/5 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl">
                  <div className="w-full h-full rounded-3xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center">
                    <div className="text-7xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      UD
                    </div>
                  </div>
                </div>
                
                {/* Enhanced Floating Badges */}
                <div className="absolute -top-6 -left-6 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-2xl text-sm font-semibold shadow-lg animate-bounce backdrop-blur-sm">
                  <Code className="w-4 h-4 inline mr-2" />
                  Developer
                </div>
                
                <div className="absolute top-8 -right-8 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-2xl text-sm font-semibold shadow-lg animate-pulse backdrop-blur-sm">
                  <Sparkles className="w-4 h-4 inline mr-2" />
                  Flutter Expert
                </div>
                
                <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-3 rounded-2xl text-sm font-semibold shadow-lg animate-bounce delay-1000 backdrop-blur-sm">
                  <Palette className="w-4 h-4 inline mr-2" />
                  UI/UX Designer
                </div>
                
                {/* Enhanced Stats with Glass Effect */}
                <div className="absolute -left-12 bottom-20 bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-6 shadow-xl hover:scale-105 transition-transform duration-300">
                  <div className="text-center">
                    <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">1.5+</div>
                    <div className="text-sm text-muted-foreground font-medium">Years Exp</div>
                  </div>
                </div>
                
                <div className="absolute -right-12 top-32 bg-card/80 backdrop-blur-xl border border-border/50 rounded-2xl p-6 shadow-xl hover:scale-105 transition-transform duration-300">
                  <div className="text-center">
                    <div className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">50+</div>
                    <div className="text-sm text-muted-foreground font-medium">Projects</div>
                  </div>
                </div>
                
                {/* Orbital Elements */}
                <div className="absolute inset-0 animate-spin" style={{ animationDuration: '20s' }}>
                  <div className="absolute top-0 left-1/2 w-2 h-2 bg-blue-400 rounded-full -translate-x-1/2"></div>
                </div>
                <div className="absolute inset-0 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}>
                  <div className="absolute bottom-0 right-1/2 w-2 h-2 bg-purple-400 rounded-full translate-x-1/2"></div>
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


import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Download, Sparkles, Code, Palette, Star, Zap, Rocket } from 'lucide-react';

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
      {/* Enhanced Multi-layer Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-purple-50/30 to-teal-50/50 dark:from-blue-950/20 dark:via-purple-950/10 dark:to-teal-950/20"></div>
      
      {/* Animated Gradient Mesh */}
      <div className="absolute inset-0 opacity-60">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-400/10 via-purple-400/10 to-teal-400/10 animate-pulse"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-pink-400/5 via-orange-400/5 to-red-400/5 animate-pulse delay-1000"></div>
      </div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large animated blobs */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-48 h-48 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-gradient-to-r from-teal-400/20 to-blue-400/20 rounded-full blur-2xl animate-pulse delay-2000"></div>
        <div className="absolute bottom-40 right-10 w-24 h-24 bg-gradient-to-r from-orange-400/20 to-red-400/20 rounded-full blur-xl animate-pulse delay-500"></div>
        
        {/* Small floating particles */}
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400/60 rounded-full animate-bounce delay-700"></div>
        <div className="absolute top-3/4 right-1/4 w-3 h-3 bg-purple-400/60 rounded-full animate-bounce delay-1500"></div>
        <div className="absolute top-1/2 left-1/6 w-1 h-1 bg-teal-400/60 rounded-full animate-pulse delay-300"></div>
        <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-pink-400/60 rounded-full animate-bounce delay-2200"></div>
        
        {/* Geometric shapes */}
        <div className="absolute top-1/4 left-1/4 w-6 h-6 border-2 border-blue-300/40 rotate-45 animate-bounce delay-700"></div>
        <div className="absolute top-3/4 right-1/4 w-4 h-4 bg-purple-300/40 rounded-full animate-bounce delay-1500"></div>
        <div className="absolute top-1/2 left-1/6 w-8 h-8 border-2 border-teal-300/40 rounded-full animate-pulse delay-300"></div>
        <div className="absolute top-2/3 right-1/5 w-5 h-5 border border-orange-300/40 rotate-12 animate-pulse delay-1800"></div>
        
        {/* Star particles */}
        <div className="absolute top-1/5 right-1/2 animate-pulse delay-1000">
          <Star className="w-3 h-3 text-yellow-400/60 fill-current" />
        </div>
        <div className="absolute bottom-1/4 left-1/3 animate-pulse delay-2500">
          <Star className="w-2 h-2 text-blue-400/60 fill-current" />
        </div>
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
          {/* Enhanced Content Section */}
          <div className="flex-1 text-center lg:text-left space-y-8">
            {/* Glowing Status Badge */}
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 backdrop-blur-sm border border-emerald-200/20 dark:border-emerald-700/30 rounded-full text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-4 animate-fade-in shadow-lg shadow-emerald-500/20">
              <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
              <span className="relative">
                Available for exciting projects
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-600 to-blue-600 rounded-full blur opacity-20 animate-pulse"></div>
              </span>
            </div>
            
            {/* Enhanced Typography with Glow Effect */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight tracking-tight">
                <span className="block text-foreground/90 mb-2">Hello, I'm</span>
                <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent animate-fade-in delay-300 relative">
                  Uttam Dhameshiya
                  <div className="absolute -inset-2 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-teal-600/20 blur-2xl opacity-60 animate-pulse"></div>
                </span>
              </h1>
              
              <div className="text-xl lg:text-3xl space-y-3 animate-fade-in delay-500">
                <p className="text-muted-foreground font-medium">
                  <span className="text-foreground bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-semibold">Flutter Developer</span> • 
                  <span className="text-foreground bg-gradient-to-r from-purple-600 to-teal-600 bg-clip-text text-transparent font-semibold"> App Architect</span> • 
                  <span className="text-foreground bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent font-semibold"> UI/UX Enthusiast</span>
                </p>
                <p className="text-lg lg:text-xl text-blue-600 dark:text-blue-400 font-medium animate-pulse">
                  Crafting seamless cross-platform experiences
                </p>
              </div>
            </div>
            
            {/* Enhanced Description with Highlight */}
            <div className="relative animate-fade-in delay-700">
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                Experienced Flutter developer with <span className="text-foreground font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">1.5 years</span> of expertise in building 
                complex mobile apps, web applications, and desktop solutions with live APIs, payment gateways, and real-time features.
              </p>
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-lg -z-10"></div>
            </div>
            
            {/* Enhanced Skills with Glow */}
            <div className="flex flex-wrap gap-3 animate-fade-in delay-900">
              {[
                { icon: Code, label: 'Flutter', color: 'from-blue-500 to-blue-600' },
                { icon: Palette, label: 'UI/UX', color: 'from-purple-500 to-purple-600' },
                { icon: Zap, label: 'Innovation', color: 'from-teal-500 to-teal-600' }
              ].map((skill, index) => (
                <div key={skill.label} className="group relative">
                  <div className={`flex items-center gap-2 px-4 py-2 bg-gradient-to-r ${skill.color}/10 backdrop-blur-sm rounded-full border border-border/50 hover:scale-105 transition-all duration-300 cursor-default`}>
                    <skill.icon className="w-4 h-4 text-primary group-hover:animate-pulse" />
                    <span className="text-sm font-medium">{skill.label}</span>
                  </div>
                  <div className={`absolute -inset-1 bg-gradient-to-r ${skill.color} rounded-full blur opacity-0 group-hover:opacity-20 transition-opacity duration-300`}></div>
                </div>
              ))}
            </div>
            
            {/* Enhanced Action Buttons with Advanced Effects */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 animate-fade-in delay-1000">
              <Button 
                onClick={scrollToPortfolio}
                size="lg" 
                className="relative bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 group h-12 px-8 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Rocket className="mr-2 h-4 w-4 group-hover:rotate-12 transition-transform relative z-10" />
                <span className="relative z-10">Explore My Work</span>
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform relative z-10" />
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
              </Button>
              <Button 
                onClick={scrollToContact}
                variant="outline" 
                size="lg"
                className="relative border-2 hover:bg-muted/50 backdrop-blur-sm h-12 px-8 hover:scale-105 transition-all duration-300 group overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <Download className="mr-2 h-4 w-4 group-hover:animate-bounce relative z-10" />
                <span className="relative z-10">Hire Me</span>
              </Button>
            </div>
          </div>

          {/* Revolutionary Profile Section */}
          <div className="flex-1 flex justify-center lg:justify-end animate-fade-in delay-1200">
            <div className="relative">
              {/* Main Profile Container with Advanced Glass Effect */}
              <div className="relative w-80 h-80 lg:w-96 lg:h-96">
                {/* Multiple Glass Layers */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/30 to-white/5 dark:from-gray-800/30 dark:to-gray-900/5 backdrop-blur-2xl border border-white/30 dark:border-gray-700/40 shadow-2xl"></div>
                <div className="absolute inset-2 rounded-3xl bg-gradient-to-br from-white/20 to-transparent dark:from-gray-800/20 backdrop-blur-xl border border-white/20 dark:border-gray-700/30"></div>
                
                {/* Central Content with Glow */}
                <div className="absolute inset-4 rounded-3xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center relative overflow-hidden">
                  <div className="text-7xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent relative z-10 hover:scale-110 transition-transform duration-300">
                    UD
                  </div>
                  
                  {/* Animated Background Pattern */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-1/4 left-1/4 w-8 h-8 border border-blue-400/40 rounded-full animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-6 h-6 border border-purple-400/40 rotate-45 animate-pulse delay-1000"></div>
                    <div className="absolute top-3/4 left-1/2 w-4 h-4 bg-teal-400/40 rounded-full animate-bounce delay-500"></div>
                  </div>
                </div>
                
                {/* Enhanced Floating Badges with Glow */}
                <div className="absolute -top-8 -left-8 group">
                  <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-2xl text-sm font-semibold shadow-xl animate-bounce backdrop-blur-sm border border-white/20">
                    <Code className="w-4 h-4 inline mr-2" />
                    Developer
                  </div>
                  <div className="absolute -inset-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
                </div>
                
                <div className="absolute top-6 -right-10 group">
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-2xl text-sm font-semibold shadow-xl animate-pulse backdrop-blur-sm border border-white/20">
                    <Sparkles className="w-4 h-4 inline mr-2" />
                    Flutter Expert
                  </div>
                  <div className="absolute -inset-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
                </div>
                
                <div className="absolute -bottom-8 -right-8 group">
                  <div className="bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-3 rounded-2xl text-sm font-semibold shadow-xl animate-bounce delay-1000 backdrop-blur-sm border border-white/20">
                    <Palette className="w-4 h-4 inline mr-2" />
                    UI/UX Designer
                  </div>
                  <div className="absolute -inset-2 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity"></div>
                </div>
                
                {/* Enhanced Stats with Advanced Glass Effect */}
                <div className="absolute -left-16 bottom-16 group">
                  <div className="bg-card/90 backdrop-blur-2xl border border-border/50 rounded-2xl p-6 shadow-2xl hover:scale-105 transition-all duration-300">
                    <div className="text-center">
                      <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">1.5+</div>
                      <div className="text-sm text-muted-foreground font-medium">Years Exp</div>
                    </div>
                  </div>
                  <div className="absolute -inset-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                
                <div className="absolute -right-16 top-28 group">
                  <div className="bg-card/90 backdrop-blur-2xl border border-border/50 rounded-2xl p-6 shadow-2xl hover:scale-105 transition-all duration-300">
                    <div className="text-center">
                      <div className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-emerald-600 bg-clip-text text-transparent">50+</div>
                      <div className="text-sm text-muted-foreground font-medium">Projects</div>
                    </div>
                  </div>
                  <div className="absolute -inset-2 bg-gradient-to-r from-teal-600/20 to-emerald-600/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                
                {/* Enhanced Orbital Elements */}
                <div className="absolute inset-0 animate-spin" style={{ animationDuration: '20s' }}>
                  <div className="absolute top-0 left-1/2 w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full -translate-x-1/2 shadow-lg"></div>
                </div>
                <div className="absolute inset-0 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }}>
                  <div className="absolute bottom-0 right-1/2 w-3 h-3 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full translate-x-1/2 shadow-lg"></div>
                </div>
                <div className="absolute inset-0 animate-spin" style={{ animationDuration: '25s' }}>
                  <div className="absolute top-1/2 left-0 w-2 h-2 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full -translate-y-1/2 shadow-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }}></div>
    </section>
  );
};

export default Hero;


import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Smartphone, Globe, Calendar, Star, Zap, Heart, Award } from 'lucide-react';

const Portfolio = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const projects = [
    {
      id: 1,
      title: 'Whosin',
      description: 'Comprehensive booking application featuring real-time chat, secure payment integration, user authentication, and location-based services. Built with modern UI/UX principles.',
      technologies: ['Flutter', 'Firebase', 'Payment Gateway', 'Real-time Chat', 'Location Services', 'REST APIs'],
      category: 'Mobile App',
      features: ['Real-time Chat', 'Payment Integration', 'Location Services', 'User Authentication'],
      icon: Smartphone,
      color: 'from-blue-500 to-blue-600',
      bgGradient: 'from-blue-500/5 to-purple-500/5',
      rating: 5,
      downloads: '10K+'
    },
    {
      id: 2,
      title: 'Yalator',
      description: 'Advanced hotel and flight booking platform with real-time data integration, dynamic pricing, search filters, and seamless booking experience.',
      technologies: ['Flutter', 'REST APIs', 'Real-time Data', 'Payment Gateway', 'Firebase', 'State Management'],
      category: 'Travel App',
      features: ['Hotel Booking', 'Flight Booking', 'Real-time Pricing', 'Search & Filters'],
      icon: Globe,
      color: 'from-teal-500 to-teal-600',
      bgGradient: 'from-teal-500/5 to-emerald-500/5',
      rating: 5,
      downloads: '15K+'
    },
    {
      id: 3,
      title: '7 Nights',
      description: 'Multi-service platform offering travel planning, food ordering, and bar booking services. Features comprehensive booking management and user preferences.',
      technologies: ['Flutter', 'Firebase', 'Multi-service Integration', 'Booking System', 'UI/UX Design'],
      category: 'Lifestyle App',
      features: ['Travel Booking', 'Food Ordering', 'Bar Reservations', 'Service Management'],
      icon: Calendar,
      color: 'from-purple-500 to-purple-600',
      bgGradient: 'from-purple-500/5 to-pink-500/5',
      rating: 5,
      downloads: '8K+'
    }
  ];

  return (
    <section id="portfolio" className="py-20 relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-purple-50/20 to-teal-50/30 dark:from-blue-950/10 dark:via-purple-950/5 dark:to-teal-950/10"></div>
      
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-10 w-32 h-32 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-24 h-24 bg-gradient-to-r from-teal-400/10 to-emerald-400/10 rounded-full blur-xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-blue-200/20 dark:border-blue-700/30 rounded-full text-blue-600 dark:text-blue-400 text-sm font-medium mb-6">
            <Award className="w-4 h-4 mr-2 animate-pulse" />
            Featured Projects
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            My <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Showcasing innovative projects that demonstrate technical expertise and creative problem-solving
          </p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className="group relative hover:shadow-2xl transition-all duration-500 hover:scale-105 overflow-hidden border-0 bg-card/80 backdrop-blur-xl"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Animated background gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              {/* Glow effect */}
              <div className={`absolute -inset-1 bg-gradient-to-r ${project.color} rounded-lg blur opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
              
              <CardHeader className="pb-4 relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className={`relative p-3 bg-gradient-to-r ${project.color} rounded-lg text-white group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <project.icon className="h-6 w-6" />
                    <div className={`absolute -inset-1 bg-gradient-to-r ${project.color} rounded-lg blur opacity-50 animate-pulse`}></div>
                  </div>
                  <Badge variant="outline" className="text-xs backdrop-blur-sm border-border/50">
                    {project.category}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between mb-2">
                  <CardTitle className="text-xl group-hover:text-blue-500 transition-colors">
                    {project.title}
                  </CardTitle>
                  <div className="flex items-center gap-1">
                    {[...Array(project.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4 text-red-400" />
                    <span>{project.downloads}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    <span>Popular</span>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4 relative z-10">
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                
                <div>
                  <h4 className="font-semibold mb-2 text-sm flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-400" />
                    Key Features:
                  </h4>
                  <div className="grid grid-cols-2 gap-1 text-sm">
                    {project.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-muted-foreground group-hover:text-foreground transition-colors">
                        <div className="w-1 h-1 bg-blue-500 rounded-full mr-2 group-hover:bg-purple-500 transition-colors"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2 text-sm flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    Technologies:
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech, idx) => (
                      <Badge 
                        key={idx} 
                        variant="secondary" 
                        className="text-xs px-2 py-1 hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-2 pt-4">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 hover:bg-blue-500 hover:text-white transition-all duration-300 hover:scale-105 hover:shadow-lg border-border/50"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Demo
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 hover:bg-teal-500 hover:text-white transition-all duration-300 hover:scale-105 hover:shadow-lg border-border/50"
                  >
                    <Github className="h-4 w-4 mr-2" />
                    Source
                  </Button>
                </div>
              </CardContent>
              
              {/* Hover indicator */}
              {hoveredProject === project.id && (
                <div className="absolute top-2 right-2 animate-pulse">
                  <div className="w-2 h-2 bg-blue-400 rounded-full shadow-lg"></div>
                </div>
              )}
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500/10 to-teal-500/10 backdrop-blur-sm border border-blue-200/20 dark:border-blue-700/30 rounded-full text-muted-foreground mb-6">
            <Star className="w-4 h-4 mr-2 text-yellow-400" />
            Want to see more projects or discuss a collaboration?
          </div>
          <Button 
            size="lg"
            onClick={() => {
              const element = document.querySelector('#contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="relative bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 px-8 py-3 overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <span className="relative z-10 flex items-center gap-2">
              <Heart className="w-4 h-4" />
              Get In Touch
              <Star className="w-4 h-4" />
            </span>
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

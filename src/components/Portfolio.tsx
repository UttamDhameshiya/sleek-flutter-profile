
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, Smartphone, Globe, Calendar } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      id: 1,
      title: 'Whosin',
      description: 'Comprehensive booking application featuring real-time chat, secure payment integration, user authentication, and location-based services. Built with modern UI/UX principles.',
      technologies: ['Flutter', 'Firebase', 'Payment Gateway', 'Real-time Chat', 'Location Services', 'REST APIs'],
      category: 'Mobile App',
      features: ['Real-time Chat', 'Payment Integration', 'Location Services', 'User Authentication'],
      icon: Smartphone,
      color: 'bg-blue-500'
    },
    {
      id: 2,
      title: 'Yalator',
      description: 'Advanced hotel and flight booking platform with real-time data integration, dynamic pricing, search filters, and seamless booking experience.',
      technologies: ['Flutter', 'REST APIs', 'Real-time Data', 'Payment Gateway', 'Firebase', 'State Management'],
      category: 'Travel App',
      features: ['Hotel Booking', 'Flight Booking', 'Real-time Pricing', 'Search & Filters'],
      icon: Globe,
      color: 'bg-teal-500'
    },
    {
      id: 3,
      title: '7 Nights',
      description: 'Multi-service platform offering travel planning, food ordering, and bar booking services. Features comprehensive booking management and user preferences.',
      technologies: ['Flutter', 'Firebase', 'Multi-service Integration', 'Booking System', 'UI/UX Design'],
      category: 'Lifestyle App',
      features: ['Travel Booking', 'Food Ordering', 'Bar Reservations', 'Service Management'],
      icon: Calendar,
      color: 'bg-purple-500'
    }
  ];

  return (
    <section id="portfolio" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            My <span className="text-blue-500">Portfolio</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Showcasing innovative projects that demonstrate technical expertise and creative problem-solving
          </p>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className="group hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 ${project.color} rounded-lg text-white group-hover:scale-110 transition-transform`}>
                    <project.icon className="h-6 w-6" />
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {project.category}
                  </Badge>
                </div>
                <CardTitle className="text-xl group-hover:text-blue-500 transition-colors">
                  {project.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>
                
                <div>
                  <h4 className="font-semibold mb-2 text-sm">Key Features:</h4>
                  <div className="grid grid-cols-2 gap-1 text-sm">
                    {project.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-muted-foreground">
                        <div className="w-1 h-1 bg-blue-500 rounded-full mr-2"></div>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="font-semibold mb-2 text-sm">Technologies:</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech, idx) => (
                      <Badge 
                        key={idx} 
                        variant="secondary" 
                        className="text-xs px-2 py-1"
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
                    className="flex-1 hover:bg-blue-500 hover:text-white transition-colors"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Demo
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 hover:bg-teal-500 hover:text-white transition-colors"
                  >
                    <Github className="h-4 w-4 mr-2" />
                    Source
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">
            Want to see more projects or discuss a collaboration?
          </p>
          <Button 
            size="lg"
            onClick={() => {
              const element = document.querySelector('#contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-gradient-to-r from-blue-500 to-teal-500 hover:from-blue-600 hover:to-teal-600"
          >
            Get In Touch
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

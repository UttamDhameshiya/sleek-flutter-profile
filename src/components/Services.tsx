
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Smartphone, 
  Globe, 
  Monitor, 
  Palette, 
  Cpu, 
  CreditCard, 
  MapPin, 
  Zap 
} from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Cross-platform mobile applications using Flutter for Android and iOS with native performance and beautiful UI.',
      features: ['Cross-platform Development', 'Native Performance', 'App Store Deployment', 'Maintenance & Support'],
      color: 'bg-blue-500'
    },
    {
      icon: Globe,
      title: 'Web App Development',
      description: 'Responsive web applications with modern frameworks, optimized for performance and user experience.',
      features: ['Responsive Design', 'Progressive Web Apps', 'API Integration', 'Performance Optimization'],
      color: 'bg-teal-500'
    },
    {
      icon: Monitor,
      title: 'Desktop/macOS Applications',
      description: 'Cross-platform desktop applications for Windows, macOS, and Linux using Flutter desktop framework.',
      features: ['Cross-platform Desktop', 'Native Integration', 'System APIs', 'Distribution Support'],
      color: 'bg-purple-500'
    },
    {
      icon: Palette,
      title: 'UI/UX Design',
      description: 'User-centered design approach creating intuitive interfaces that enhance user experience and engagement.',
      features: ['User Research', 'Wireframing & Prototyping', 'Visual Design', 'Usability Testing'],
      color: 'bg-orange-500'
    },
    {
      icon: Cpu,
      title: 'API Integration & Firebase',
      description: 'Seamless integration of REST APIs, Firebase services, and third-party services for robust app functionality.',
      features: ['REST API Integration', 'Firebase Setup', 'Real-time Database', 'Cloud Functions'],
      color: 'bg-green-500'
    },
    {
      icon: CreditCard,
      title: 'Payment Gateway Integration',
      description: 'Secure payment processing integration with popular gateways for seamless transaction experiences.',
      features: ['Multiple Payment Options', 'Secure Transactions', 'PCI Compliance', 'Refund Management'],
      color: 'bg-red-500'
    },
    {
      icon: MapPin,
      title: 'Location & Map Integration',
      description: 'Advanced location-based features including GPS tracking, maps integration, and geofencing capabilities.',
      features: ['GPS & Location Services', 'Interactive Maps', 'Geofencing', 'Route Planning'],
      color: 'bg-indigo-500'
    },
    {
      icon: Zap,
      title: 'Real-time Features',
      description: 'Implementation of real-time functionality including chat systems, live updates, and instant notifications.',
      features: ['Real-time Chat', 'Live Data Sync', 'Push Notifications', 'WebSocket Integration'],
      color: 'bg-yellow-500'
    }
  ];

  return (
    <section id="services" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            My <span className="text-blue-500">Services</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive development services to bring your ideas to life with cutting-edge technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 hover:scale-105 border-0 bg-card/50 backdrop-blur"
            >
              <CardHeader className="pb-4">
                <div className={`w-12 h-12 ${service.color} rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform`}>
                  <service.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg group-hover:text-blue-500 transition-colors">
                  {service.title}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {service.description}
                </p>
                
                <div>
                  <h4 className="font-semibold mb-2 text-sm">Key Features:</h4>
                  <ul className="space-y-1">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-xs text-muted-foreground">
                        <div className="w-1 h-1 bg-blue-500 rounded-full mr-2 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-500/10 to-teal-500/10 rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Project?</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Let's discuss your requirements and create something amazing together. 
              I'm here to help transform your ideas into reality with professional development services.
            </p>
            <button 
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-gradient-to-r from-blue-500 to-teal-500 text-white px-8 py-3 rounded-lg font-semibold hover:from-blue-600 hover:to-teal-600 transition-all transform hover:scale-105"
            >
              Let's Talk
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

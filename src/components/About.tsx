
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Award, Code, Palette } from 'lucide-react';

const About = () => {
  const skills = [
    'Flutter', 'Dart', 'Firebase', 'REST APIs', 'UI/UX Design',
    'Web Development', 'Desktop Apps', 'Payment Gateway', 'Real-time Chat',
    'Location Services', 'State Management', 'Cross-Platform Development'
  ];

  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      percentage: '80%',
      icon: GraduationCap,
      color: 'bg-blue-500'
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      percentage: 'High Percentage',
      icon: Award,
      color: 'bg-teal-500'
    },
    {
      degree: '12th Grade',
      percentage: '95.87%',
      icon: Award,
      color: 'bg-purple-500'
    }
  ];

  return (
    <section id="about" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            About <span className="text-blue-500">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Passionate developer dedicated to creating innovative solutions and exceptional user experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Personal Bio */}
          <div className="space-y-6">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <Code className="h-6 w-6 text-blue-500" />
                  </div>
                  <h3 className="text-2xl font-semibold">My Journey</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  As a skilled Flutter Developer with 1.5 years of professional experience, I specialize in 
                  creating seamless cross-platform applications that deliver exceptional user experiences. 
                  My expertise spans mobile app development, web applications, UI/UX design, and desktop solutions.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  I have successfully built complex applications integrating live APIs, payment gateways, 
                  real-time chat systems, booking platforms, and location-based services. My approach combines 
                  technical excellence with creative design thinking to deliver solutions that not only work 
                  flawlessly but also delight users.
                </p>
              </CardContent>
            </Card>

            {/* Skills */}
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-teal-500/10 rounded-lg">
                    <Palette className="h-6 w-6 text-teal-500" />
                  </div>
                  <h3 className="text-2xl font-semibold">Skills & Technologies</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <Badge 
                      key={index} 
                      variant="secondary" 
                      className="px-3 py-1 hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Education */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-center lg:text-left mb-6">Education</h3>
            {education.map((edu, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all hover:scale-105">
                <CardContent className="flex items-center gap-4">
                  <div className={`p-3 ${edu.color} rounded-lg text-white`}>
                    <edu.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg">{edu.degree}</h4>
                    <p className="text-muted-foreground">Score: {edu.percentage}</p>
                  </div>
                  <div className="text-2xl font-bold text-primary">
                    {edu.percentage}
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Quick Stats */}
            <Card className="p-6 bg-gradient-to-r from-blue-500/10 to-teal-500/10 border-none">
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-blue-500">1.5+</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-teal-500">50+</div>
                    <div className="text-sm text-muted-foreground">Projects Completed</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

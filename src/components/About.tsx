
import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Award, Code, Palette, Star, Zap, Trophy, Target } from 'lucide-react';

const About = () => {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const skills = [
    { name: 'Flutter', level: 95, color: 'from-blue-500 to-blue-600' },
    { name: 'Dart', level: 92, color: 'from-indigo-500 to-indigo-600' },
    { name: 'Firebase', level: 88, color: 'from-orange-500 to-orange-600' },
    { name: 'REST APIs', level: 90, color: 'from-green-500 to-green-600' },
    { name: 'UI/UX Design', level: 85, color: 'from-purple-500 to-purple-600' },
    { name: 'Web Development', level: 80, color: 'from-teal-500 to-teal-600' },
    { name: 'Desktop Apps', level: 78, color: 'from-cyan-500 to-cyan-600' },
    { name: 'Payment Gateway', level: 87, color: 'from-emerald-500 to-emerald-600' },
    { name: 'Real-time Chat', level: 89, color: 'from-pink-500 to-pink-600' },
    { name: 'Location Services', level: 82, color: 'from-red-500 to-red-600' },
    { name: 'State Management', level: 91, color: 'from-violet-500 to-violet-600' },
    { name: 'Cross-Platform', level: 93, color: 'from-yellow-500 to-yellow-600' }
  ];

  const education = [
    {
      degree: 'Master of Computer Applications (MCA)',
      percentage: '80%',
      icon: GraduationCap,
      color: 'from-blue-500 to-blue-600',
      description: 'Advanced computer science concepts and software development'
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      percentage: 'High Percentage',
      icon: Award,
      color: 'from-teal-500 to-teal-600',
      description: 'Foundation in programming and computer applications'
    },
    {
      degree: '12th Grade',
      percentage: '95.87%',
      icon: Trophy,
      color: 'from-purple-500 to-purple-600',
      description: 'Excellent academic performance with distinction'
    }
  ];

  const achievements = [
    { icon: Star, label: '50+ Projects', value: '50+', color: 'text-yellow-400' },
    { icon: Trophy, label: 'Years Experience', value: '1.5+', color: 'text-blue-400' },
    { icon: Target, label: 'Success Rate', value: '99%', color: 'text-green-400' },
    { icon: Zap, label: 'Client Rating', value: '4.9/5', color: 'text-purple-400' }
  ];

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-muted/80 via-muted/40 to-background dark:from-muted/20 dark:via-muted/10 dark:to-background"></div>
      
      {/* Floating elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-gradient-to-r from-teal-400/10 to-emerald-400/10 rounded-full blur-xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-blue-400/20 rounded-full animate-bounce delay-500"></div>
        <div className="absolute bottom-1/3 right-1/3 w-3 h-3 bg-purple-400/20 rounded-full animate-bounce delay-1500"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-blue-200/20 dark:border-blue-700/30 rounded-full text-blue-600 dark:text-blue-400 text-sm font-medium mb-6">
            <Star className="w-4 h-4 mr-2 animate-pulse" />
            About Me
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            About <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Passionate developer dedicated to creating innovative solutions and exceptional user experiences
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Personal Bio */}
          <div className="space-y-6">
            <Card className="p-6 hover:shadow-xl transition-all duration-500 hover:scale-105 bg-card/80 backdrop-blur-xl border-border/50 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="space-y-4 relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-r from-blue-500/10 to-blue-600/10 rounded-lg backdrop-blur-sm">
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

            {/* Enhanced Skills with Progress Bars */}
            <Card className="p-6 hover:shadow-xl transition-all duration-500 hover:scale-105 bg-card/80 backdrop-blur-xl border-border/50 relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-teal-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <CardContent className="space-y-4 relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gradient-to-r from-teal-500/10 to-teal-600/10 rounded-lg backdrop-blur-sm">
                    <Palette className="h-6 w-6 text-teal-500" />
                  </div>
                  <h3 className="text-2xl font-semibold">Skills & Technologies</h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {skills.map((skill, index) => (
                    <div 
                      key={index} 
                      className="group/skill relative"
                      onMouseEnter={() => setHoveredSkill(skill.name)}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-xs text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-muted/50 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full bg-gradient-to-r ${skill.color} transition-all duration-1000 ease-out relative overflow-hidden`}
                          style={{ width: hoveredSkill === skill.name ? `${skill.level}%` : '0%' }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Education and Achievements */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-center lg:text-left mb-6 flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-blue-500" />
              Education & Achievements
            </h3>
            
            {education.map((edu, index) => (
              <Card key={index} className="p-6 hover:shadow-xl transition-all duration-500 hover:scale-105 bg-card/80 backdrop-blur-xl border-border/50 relative overflow-hidden group">
                <div className={`absolute inset-0 bg-gradient-to-br ${edu.color}/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                <CardContent className="flex items-center gap-4 relative z-10">
                  <div className={`p-3 bg-gradient-to-r ${edu.color} rounded-lg text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <edu.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg">{edu.degree}</h4>
                    <p className="text-sm text-muted-foreground mb-1">{edu.description}</p>
                    <p className="text-muted-foreground">Score: {edu.percentage}</p>
                  </div>
                  <div className={`text-2xl font-bold bg-gradient-to-r ${edu.color} bg-clip-text text-transparent`}>
                    {edu.percentage}
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Enhanced Stats Grid */}
            <Card className="p-6 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-teal-500/10 border-border/50 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-teal-500/5 animate-pulse"></div>
              <CardContent className="relative z-10">
                <div className="grid grid-cols-2 gap-6">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="text-center group/achievement">
                      <div className="flex justify-center mb-2">
                        <achievement.icon className={`w-8 h-8 ${achievement.color} group-hover/achievement:scale-110 transition-transform duration-300`} />
                      </div>
                      <div className={`text-2xl font-bold ${achievement.color} mb-1`}>
                        {achievement.value}
                      </div>
                      <div className="text-xs text-muted-foreground font-medium">
                        {achievement.label}
                      </div>
                    </div>
                  ))}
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

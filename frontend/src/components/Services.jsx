import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Terminal, HardDrive, RefreshCw, CheckCircle } from 'lucide-react';
import { mockServices } from '../mock';

const iconMap = {
  terminal: Terminal,
  'hard-drive': HardDrive,
  'refresh-cw': RefreshCw
};

const Services = () => {
  return (
    <section id="services" className="py-20 bg-slate-950">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Tech Services
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Professional software troubleshooting and system optimization services
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {mockServices.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <Card 
                key={service.id} 
                className="bg-slate-900 border-slate-800 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10 hover:-translate-y-1 group"
              >
                <CardHeader>
                  <div className="w-14 h-14 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-4 group-hover:bg-cyan-500/20 transition-colors duration-300">
                    <IconComponent className="w-7 h-7 text-cyan-400" />
                  </div>
                  <CardTitle className="text-2xl text-white mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-slate-400 text-base">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-slate-300">
                        <CheckCircle className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
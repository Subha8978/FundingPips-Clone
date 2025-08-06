import React from 'react';
import { features } from '../../data/mockData';
import { 
  TrendingUp, 
  Shield, 
  Zap, 
  BarChart, 
  Users, 
  Award 
} from 'lucide-react';

const FeaturesSection = () => {
  const iconMap = {
    TrendingUp,
    Shield,
    Zap,
    BarChart,
    Users,
    Award
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose FundingPips?
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We provide the tools, platforms, and support you need to succeed as a professional trader
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <div 
                key={feature.title} 
                className="group p-8 rounded-2xl border border-gray-200 hover:border-emerald-200 hover:shadow-lg transition-all duration-300 bg-white hover:bg-gradient-to-br hover:from-emerald-50/30 hover:to-teal-50/30"
              >
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="h-6 w-6 text-emerald-600" />
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
        
        {/* Platforms section */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Trade on Your Preferred Platform
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="bg-gray-100 px-6 py-3 rounded-lg font-semibold text-gray-700">
              MetaTrader 5
            </div>
            <div className="bg-gray-100 px-6 py-3 rounded-lg font-semibold text-gray-700">
              cTrader
            </div>
            <div className="bg-gray-100 px-6 py-3 rounded-lg font-semibold text-gray-700">
              Match-Trader
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
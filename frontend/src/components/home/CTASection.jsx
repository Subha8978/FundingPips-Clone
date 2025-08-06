import React from 'react';
import { Button } from '../ui/button';
import { ArrowRight, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-500/20 text-emerald-400 text-sm font-medium">
              <TrendingUp className="h-4 w-4 mr-2" />
              Ready to Get Funded?
            </div>
            
            <h2 className="text-3xl md:text-5xl font-bold">
              Start Your Trading Journey
              <br />
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Today
              </span>
            </h2>
            
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Join thousands of successful traders who have proven their skills and earned funded accounts. 
              Your trading career transformation starts with a single click.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/challenges">
              <Button size="lg" className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-8 py-4 text-lg group">
                Start Challenge Now
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button variant="outline" size="lg" className="border-gray-400 text-gray-300 hover:bg-white/10 px-8 py-4 text-lg">
                View Pricing
              </Button>
            </Link>
          </div>
          
          <div className="text-center pt-8 border-t border-gray-700">
            <p className="text-gray-400 text-sm">
              No hidden fees • 24/7 support • Risk-free evaluation
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
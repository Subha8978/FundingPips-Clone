import React from 'react';
import { Button } from '../ui/button';
import { ArrowRight, CheckCircle, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-gray-50 to-white py-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium">
                <TrendingUp className="h-4 w-4 mr-2" />
                Trusted by 15,000+ traders worldwide
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                Get Funded.
                <br />
                <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Start Trading.
                </span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed max-w-xl">
                Prove your trading skills through our evaluation challenges and 
                get access to funded accounts up to $100,000 with up to 100% profit split.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-emerald-500" />
                <span className="text-gray-700">No time limits on most challenges</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-emerald-500" />
                <span className="text-gray-700">Bi-weekly payouts up to 100% profit split</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-emerald-500" />
                <span className="text-gray-700">Multiple trading platforms supported</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/challenges">
                <Button size="lg" className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-8 py-4 text-lg group">
                  Start Your Challenge
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" size="lg" className="px-8 py-4 text-lg border-gray-300 text-gray-700 hover:bg-gray-50">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Right content - Trading Dashboard Mockup */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Trading Dashboard</h3>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">Live</span>
                  </div>
                </div>
                
                {/* Stats Cards */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-4 rounded-lg border border-emerald-100">
                    <div className="text-sm text-emerald-600 font-medium">Account Balance</div>
                    <div className="text-2xl font-bold text-emerald-700">$52,450</div>
                    <div className="text-xs text-emerald-600">+4.9% today</div>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100">
                    <div className="text-sm text-blue-600 font-medium">Profit This Month</div>
                    <div className="text-2xl font-bold text-blue-700">$2,450</div>
                    <div className="text-xs text-blue-600">78% win rate</div>
                  </div>
                </div>
                
                {/* Chart placeholder */}
                <div className="h-32 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-8 w-8 text-gray-400" />
                </div>
                
                {/* Recent trades */}
                <div className="space-y-2">
                  <h4 className="font-medium text-gray-900 text-sm">Recent Trades</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-2 bg-green-50 rounded border border-green-100">
                      <span className="text-sm font-medium">EUR/USD</span>
                      <span className="text-sm text-green-600 font-medium">+$340</span>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-green-50 rounded border border-green-100">
                      <span className="text-sm font-medium">GBP/JPY</span>
                      <span className="text-sm text-green-600 font-medium">+$180</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-2 rounded-full shadow-lg">
              <div className="text-sm font-semibold">Funded Account</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
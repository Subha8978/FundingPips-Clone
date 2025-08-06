import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { challengeTypes } from '../../data/mockData';
import { ArrowRight, Target, Shield, Clock, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const ChallengesOverview = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Choose Your Path to Funding
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Select from our range of evaluation challenges designed to match your trading style and experience level
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {challengeTypes.map((challenge) => (
            <Card key={challenge.id} className={`relative overflow-hidden border-2 transition-all duration-300 hover:shadow-xl hover:border-emerald-200 ${challenge.popular ? 'border-emerald-200 bg-gradient-to-br from-emerald-50/50 to-teal-50/50' : 'border-gray-200 hover:border-gray-300'}`}>
              {challenge.popular && (
                <div className="absolute top-4 right-4">
                  <Badge className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                  <div className={`w-12 h-12 rounded-lg ${challenge.popular ? 'bg-gradient-to-br from-emerald-600 to-teal-600' : 'bg-gradient-to-br from-gray-600 to-gray-700'} flex items-center justify-center mr-4`}>
                    <TrendingUp className="h-6 w-6 text-white" />
                  </div>
                  {challenge.name}
                </CardTitle>
                <CardDescription className="text-gray-600 text-base">
                  {challenge.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <Target className="h-5 w-5 text-emerald-600" />
                    <div>
                      <div className="text-sm text-gray-600">Profit Target</div>
                      <div className="font-semibold text-gray-900">{challenge.profitTarget}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Shield className="h-5 w-5 text-red-500" />
                    <div>
                      <div className="text-sm text-gray-600">Max Daily Loss</div>
                      <div className="font-semibold text-gray-900">{challenge.maxDailyLoss}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Clock className="h-5 w-5 text-blue-500" />
                    <div>
                      <div className="text-sm text-gray-600">Time Limit</div>
                      <div className="font-semibold text-gray-900">{challenge.timeLimit}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                    <div>
                      <div className="text-sm text-gray-600">Profit Split</div>
                      <div className="font-semibold text-gray-900">{challenge.profitSplit}</div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4 border border-gray-200">
                  <div className="text-sm text-gray-600 mb-2">Starting from</div>
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-gray-900">
                      {challenge.pricing[0].price}
                    </div>
                    <div className="text-sm text-gray-600">
                      for {challenge.pricing[0].account} account
                    </div>
                  </div>
                </div>
                
                <Button 
                  className={`w-full ${challenge.popular ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700' : 'bg-gray-900 hover:bg-gray-800'} text-white group`}
                  asChild
                >
                  <Link to="/challenges">
                    View Details
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link to="/challenges">
            <Button variant="outline" size="lg" className="border-gray-300 text-gray-700 hover:bg-gray-50">
              Compare All Challenges
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ChallengesOverview;
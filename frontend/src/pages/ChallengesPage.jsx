import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { challengeTypes } from '../data/mockData';
import { 
  Target, 
  Shield, 
  Clock, 
  TrendingUp, 
  CheckCircle, 
  ArrowRight,
  Calendar,
  Users
} from 'lucide-react';

const ChallengesPage = () => {
  const [selectedChallenge, setSelectedChallenge] = useState('one-step');

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Trading Challenges
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose from our comprehensive evaluation programs designed to assess and fund skilled traders
            </p>
          </div>
        </div>
      </section>

      {/* Challenge Selection */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs value={selectedChallenge} onValueChange={setSelectedChallenge} className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-12">
              {challengeTypes.map((challenge) => (
                <TabsTrigger key={challenge.id} value={challenge.id} className="text-center">
                  {challenge.name}
                </TabsTrigger>
              ))}
            </TabsList>

            {challengeTypes.map((challenge) => (
              <TabsContent key={challenge.id} value={challenge.id}>
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Challenge Details */}
                  <div className="lg:col-span-2">
                    <Card className={`border-2 ${challenge.popular ? 'border-emerald-200 bg-gradient-to-br from-emerald-50/50 to-teal-50/50' : 'border-gray-200'}`}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-3xl font-bold flex items-center">
                            <div className={`w-14 h-14 rounded-lg ${challenge.popular ? 'bg-gradient-to-br from-emerald-600 to-teal-600' : 'bg-gradient-to-br from-gray-600 to-gray-700'} flex items-center justify-center mr-4`}>
                              <TrendingUp className="h-7 w-7 text-white" />
                            </div>
                            {challenge.name}
                          </CardTitle>
                          {challenge.popular && (
                            <Badge className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
                              Most Popular
                            </Badge>
                          )}
                        </div>
                        <CardDescription className="text-lg text-gray-600">
                          {challenge.description}
                        </CardDescription>
                      </CardHeader>
                      
                      <CardContent className="space-y-8">
                        {/* Key Features Grid */}
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div className="flex items-center space-x-3 p-4 bg-white/60 rounded-lg border border-gray-200">
                              <Target className="h-6 w-6 text-emerald-600" />
                              <div>
                                <div className="font-semibold text-gray-900">Profit Target</div>
                                <div className="text-gray-600">{challenge.profitTarget}</div>
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-3 p-4 bg-white/60 rounded-lg border border-gray-200">
                              <Shield className="h-6 w-6 text-red-500" />
                              <div>
                                <div className="font-semibold text-gray-900">Max Daily Loss</div>
                                <div className="text-gray-600">{challenge.maxDailyLoss}</div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="space-y-4">
                            <div className="flex items-center space-x-3 p-4 bg-white/60 rounded-lg border border-gray-200">
                              <Clock className="h-6 w-6 text-blue-500" />
                              <div>
                                <div className="font-semibold text-gray-900">Time Limit</div>
                                <div className="text-gray-600">{challenge.timeLimit}</div>
                              </div>
                            </div>
                            
                            <div className="flex items-center space-x-3 p-4 bg-white/60 rounded-lg border border-gray-200">
                              <TrendingUp className="h-6 w-6 text-green-500" />
                              <div>
                                <div className="font-semibold text-gray-900">Profit Split</div>
                                <div className="text-gray-600">Up to {challenge.profitSplit}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Additional Details */}
                        <div className="space-y-4">
                          <h3 className="text-xl font-semibold text-gray-900">Challenge Rules</h3>
                          <div className="grid md:grid-cols-2 gap-4">
                            <div className="flex items-center space-x-3">
                              <CheckCircle className="h-5 w-5 text-emerald-500" />
                              <span className="text-gray-700">Maximum Loss: {challenge.maxLoss}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <CheckCircle className="h-5 w-5 text-emerald-500" />
                              <span className="text-gray-700">Minimum Trading Days: {challenge.minTradingDays}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <CheckCircle className="h-5 w-5 text-emerald-500" />
                              <span className="text-gray-700">No EA restrictions</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <CheckCircle className="h-5 w-5 text-emerald-500" />
                              <span className="text-gray-700">No hidden fees</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  
                  {/* Pricing Sidebar */}
                  <div>
                    <Card className="sticky top-24">
                      <CardHeader>
                        <CardTitle className="text-xl">Choose Your Account Size</CardTitle>
                        <CardDescription>All prices include evaluation fee</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {challenge.pricing.map((price, index) => (
                          <div key={index} className={`p-4 border rounded-lg cursor-pointer transition-all hover:border-emerald-300 hover:bg-emerald-50/50 ${index === 2 ? 'border-emerald-300 bg-emerald-50/50' : 'border-gray-200'}`}>
                            <div className="flex justify-between items-center mb-2">
                              <span className="font-semibold text-gray-900">{price.account}</span>
                              <span className="text-2xl font-bold text-gray-900">{price.price}</span>
                            </div>
                            <Button className={`w-full ${index === 2 ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700' : 'bg-gray-900 hover:bg-gray-800'} text-white`}>
                              Start Challenge
                              <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                        
                        <div className="pt-4 border-t border-gray-200">
                          <div className="text-center">
                            <p className="text-sm text-gray-600 mb-2">Need help choosing?</p>
                            <Button variant="outline" className="w-full border-gray-300 text-gray-700">
                              Contact Support
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default ChallengesPage;
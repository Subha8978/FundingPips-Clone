import React, { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { challengeTypes } from '../data/mockData';
import { CheckCircle, ArrowRight, Star } from 'lucide-react';

const PricingPage = () => {
  const [selectedAccount, setSelectedAccount] = useState('25000');

  const accountSizes = ['5000', '10000', '25000', '50000', '100000'];
  
  const formatAccount = (size) => {
    return `$${parseInt(size).toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the account size that matches your trading goals. All prices include the complete evaluation process.
            </p>
          </div>
        </div>
      </section>

      {/* Account Size Selector */}
      <section className="py-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Account Size</h2>
            <p className="text-gray-600">Compare prices across all challenge types</p>
          </div>
          
          <Tabs value={selectedAccount} onValueChange={setSelectedAccount} className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-8">
              {accountSizes.map((size) => (
                <TabsTrigger key={size} value={size} className="font-semibold">
                  {formatAccount(size)}
                </TabsTrigger>
              ))}
            </TabsList>

            {accountSizes.map((accountSize) => (
              <TabsContent key={accountSize} value={accountSize}>
                <div className="grid lg:grid-cols-4 gap-8">
                  {challengeTypes.map((challenge) => {
                    const pricing = challenge.pricing.find(p => 
                      p.account.replace(/[$,]/g, '') === accountSize
                    );
                    
                    return (
                      <Card key={challenge.id} className={`relative border-2 transition-all duration-300 hover:shadow-xl ${challenge.popular ? 'border-emerald-200 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 scale-105' : 'border-gray-200 hover:border-emerald-200'}`}>
                        {challenge.popular && (
                          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                            <Badge className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-4 py-1">
                              <Star className="h-3 w-3 mr-1" />
                              Most Popular
                            </Badge>
                          </div>
                        )}
                        
                        <CardHeader className="text-center pt-8">
                          <CardTitle className="text-xl font-bold text-gray-900">
                            {challenge.name}
                          </CardTitle>
                          <CardDescription className="text-gray-600">
                            {challenge.description}
                          </CardDescription>
                          <div className="pt-4">
                            <div className="text-4xl font-bold text-gray-900">
                              {pricing?.price}
                            </div>
                            <div className="text-sm text-gray-600">
                              for {formatAccount(accountSize)} account
                            </div>
                          </div>
                        </CardHeader>
                        
                        <CardContent className="space-y-6">
                          <div className="space-y-3">
                            <div className="flex items-center space-x-3">
                              <CheckCircle className="h-4 w-4 text-emerald-500" />
                              <span className="text-sm text-gray-700">Profit Target: {challenge.profitTarget}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <CheckCircle className="h-4 w-4 text-emerald-500" />
                              <span className="text-sm text-gray-700">Max Daily Loss: {challenge.maxDailyLoss}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <CheckCircle className="h-4 w-4 text-emerald-500" />
                              <span className="text-sm text-gray-700">Time Limit: {challenge.timeLimit}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <CheckCircle className="h-4 w-4 text-emerald-500" />
                              <span className="text-sm text-gray-700">Profit Split: Up to {challenge.profitSplit}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <CheckCircle className="h-4 w-4 text-emerald-500" />
                              <span className="text-sm text-gray-700">Min Trading Days: {challenge.minTradingDays}</span>
                            </div>
                          </div>
                          
                          <Button 
                            className={`w-full ${challenge.popular ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700' : 'bg-gray-900 hover:bg-gray-800'} text-white group`}
                          >
                            Start Challenge
                            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </Button>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600">
              Everything you need to know about our pricing and challenges
            </p>
          </div>
          
          <div className="space-y-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Are there any additional fees?
                </h3>
                <p className="text-gray-600">
                  No, our pricing is transparent. The challenge fee is all you pay upfront. 
                  We only take our profit split from successful trades after you're funded.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  What happens if I fail the challenge?
                </h3>
                <p className="text-gray-600">
                  If you don't meet the challenge requirements, you can purchase a new challenge 
                  at any time. We also offer discount codes for returning challengers.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  How long do I have to complete the challenge?
                </h3>
                <p className="text-gray-600">
                  Most challenges have no time limits, allowing you to trade at your own pace. 
                  Only the One-Step Challenge has a 30-day time limit.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Can I upgrade my account size later?
                </h3>
                <p className="text-gray-600">
                  Yes! Our scaling program allows funded traders to increase their account size 
                  based on consistent profitable performance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default PricingPage;
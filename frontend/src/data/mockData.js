export const challengeTypes = [
  {
    id: 'one-step',
    name: 'One-Step Challenge',
    description: 'Direct path to funding through a single evaluation phase',
    profitTarget: '10%',
    maxDailyLoss: '4%',
    maxLoss: '6%',
    minTradingDays: 3,
    profitSplit: '80%',
    timeLimit: '30 days',
    popular: true,
    pricing: [
      { account: '$5,000', price: '$59' },
      { account: '$10,000', price: '$99' },
      { account: '$25,000', price: '$199' },
      { account: '$50,000', price: '$299' },
      { account: '$100,000', price: '$499' }
    ]
  },
  {
    id: 'two-step',
    name: 'Two-Step Challenge',
    description: 'Traditional evaluation model with two phases and set profit targets',
    profitTarget: 'Phase 1: 8%, Phase 2: 5%',
    maxDailyLoss: '5%',
    maxLoss: '10%',
    minTradingDays: 3,
    profitSplit: '80%',
    timeLimit: 'Unlimited',
    popular: false,
    pricing: [
      { account: '$5,000', price: '$36' },
      { account: '$10,000', price: '$66' },
      { account: '$25,000', price: '$156' },
      { account: '$50,000', price: '$266' },
      { account: '$100,000', price: '$470' }
    ]
  },
  {
    id: 'pro-challenge',
    name: 'Pro Challenge',
    description: 'For experienced traders with stricter risk parameters',
    profitTarget: 'Phase 1: 6%, Phase 2: 6%',
    maxDailyLoss: '3%',
    maxLoss: '6%',
    minTradingDays: 1,
    profitSplit: '80%',
    timeLimit: 'Unlimited',
    popular: false,
    pricing: [
      { account: '$5,000', price: '$29' },
      { account: '$10,000', price: '$55' },
      { account: '$25,000', price: '$109' },
      { account: '$50,000', price: '$199' },
      { account: '$100,000', price: '$359' }
    ]
  },
  {
    id: 'instant-funding',
    name: 'Instant Funding',
    description: 'Start trading immediately with funded account',
    profitTarget: 'No target required',
    maxDailyLoss: '3%',
    maxLoss: '5% (Trailing)',
    minTradingDays: 0,
    profitSplit: '95%',
    timeLimit: 'Ongoing',
    popular: false,
    pricing: [
      { account: '$5,000', price: '$69' },
      { account: '$10,000', price: '$99' },
      { account: '$25,000', price: '$199' },
      { account: '$50,000', price: '$299' },
      { account: '$100,000', price: '$499' }
    ]
  }
];

export const features = [
  {
    icon: 'TrendingUp',
    title: 'Multi-Platform Support',
    description: 'Trade on MetaTrader 5, cTrader, and Match-Trader platforms'
  },
  {
    icon: 'Shield',
    title: 'Risk Management',
    description: 'Advanced risk controls to protect your trading capital'
  },
  {
    icon: 'Zap',
    title: 'Instant Payouts',
    description: 'Bi-weekly payouts with up to 100% profit split'
  },
  {
    icon: 'BarChart',
    title: 'Multiple Markets',
    description: 'Access Forex, Commodities, Indices, and Crypto markets'
  },
  {
    icon: 'Users',
    title: 'Scaling Program',
    description: 'Increase your account size based on consistent performance'
  },
  {
    icon: 'Award',
    title: '24/7 Support',
    description: 'Expert support team available around the clock'
  }
];

export const testimonials = [
  {
    name: 'Alex Chen',
    location: 'Singapore',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    text: 'FundingPips changed my trading career. The evaluation process was fair and transparent. I got funded within 2 months and have been trading profitably ever since.',
    rating: 5,
    challenge: 'One-Step Challenge',
    funded: '$50,000'
  },
  {
    name: 'Maria Rodriguez',
    location: 'Mexico',
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612a780?w=150&h=150&fit=crop&crop=face',
    text: 'The Pro Challenge was perfect for my trading style. Strict rules but fair profit splits. I\'ve scaled my account to $200k and couldn\'t be happier.',
    rating: 5,
    challenge: 'Pro Challenge',
    funded: '$200,000'
  },
  {
    name: 'James Thompson',
    location: 'United Kingdom',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    text: 'Great platform with excellent support. The Two-Step Challenge helped me prove my consistency. Regular payouts and professional service throughout.',
    rating: 5,
    challenge: 'Two-Step Challenge',
    funded: '$100,000'
  }
];

export const stats = [
  { label: 'Funded Traders', value: '15,000+' },
  { label: 'Total Payouts', value: '$50M+' },
  { label: 'Success Rate', value: '78%' },
  { label: 'Average Payout', value: '$2,500' }
];

export const platforms = [
  { name: 'MetaTrader 5', logo: 'https://via.placeholder.com/100x40?text=MT5' },
  { name: 'cTrader', logo: 'https://via.placeholder.com/100x40?text=cTrader' },
  { name: 'Match-Trader', logo: 'https://via.placeholder.com/100x40?text=Match' }
];
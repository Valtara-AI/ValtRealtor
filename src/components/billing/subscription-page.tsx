"use client";

import {
    Check,
    CreditCard,
    Crown,
    DollarSign,
    Shield,
    TrendingUp,
    Users,
    X
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { Switch } from '../ui/switch';

interface PlanFeature {
  name: string;
  included: boolean;
  premium?: boolean;
}

interface Plan {
  id: string;
  name: string;
  price: number;
  currency: string;
  period: string;
  maxProperties: number;
  maxUnits: number;
  popular?: boolean;
  features: PlanFeature[];
  description: string;
}

interface UsageStats {
  currentProperties: number;
  currentUnits: number;
  screeningRevenue: number;
  marketplaceCommissions: number;
  monthlyTransactions: number;
}

export function SubscriptionPage() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [currentPlan, setCurrentPlan] = useState('growth');
  
  const [usage] = useState<UsageStats>({
    currentProperties: 8,
    currentUnits: 23,
    screeningRevenue: 245.50,
    marketplaceCommissions: 89.25,
    monthlyTransactions: 156
  });

  const plans: Plan[] = [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      currency: 'CAD',
      period: billingPeriod,
      maxProperties: 1,
      maxUnits: 1,
      description: 'Perfect for getting started with one property',
      features: [
        { name: 'Basic property listing', included: true },
        { name: 'Tenant portal access', included: true },
        { name: 'Basic maintenance tracking', included: true },
        { name: 'Email support', included: true },
        { name: 'Tenant screening (tenant-paid)', included: true },
        { name: 'Advanced reporting', included: false },
        { name: 'ACH payments', included: false },
        { name: 'Vendor marketplace', included: false },
        { name: 'Compliance automation', included: false, premium: true },
        { name: 'White-label options', included: false, premium: true }
      ]
    },
    {
      id: 'starter',
      name: 'Starter',
      price: billingPeriod === 'monthly' ? 19 : 190,
      currency: 'CAD',
      period: billingPeriod,
      maxProperties: 5,
      maxUnits: 15,
      description: 'Ideal for small landlords with multiple properties',
      features: [
        { name: 'Up to 5 properties', included: true },
        { name: 'All Free features', included: true },
        { name: 'Free ACH rent collection', included: true },
        { name: 'Basic vendor marketplace', included: true },
        { name: 'Monthly reporting', included: true },
        { name: 'Phone support', included: true },
        { name: 'Instant payouts (fees apply)', included: true },
        { name: 'Advanced analytics', included: false },
        { name: 'Compliance automation', included: false, premium: true },
        { name: 'Custom branding', included: false, premium: true }
      ]
    },
    {
      id: 'growth',
      name: 'Growth',
      price: billingPeriod === 'monthly' ? 75 : 750,
      currency: 'CAD',
      period: billingPeriod,
      maxProperties: 25,
      maxUnits: 100,
      popular: true,
      description: 'Best for growing property management businesses',
      features: [
        { name: 'Up to 25 properties', included: true },
        { name: 'All Starter features', included: true },
        { name: 'Advanced reporting & analytics', included: true },
        { name: 'Priority vendor matching', included: true },
        { name: 'Custom lease templates', included: true },
        { name: 'Priority support', included: true },
        { name: 'Bulk operations', included: true },
        { name: 'API access', included: true },
        { name: 'Compliance automation', included: false, premium: true },
        { name: 'White-label portal', included: false, premium: true }
      ]
    },
    {
      id: 'pro',
      name: 'Professional',
      price: billingPeriod === 'monthly' ? 200 : 2000,
      currency: 'CAD',
      period: billingPeriod,
      maxProperties: 999,
      maxUnits: 999,
      description: 'Complete solution for professional property managers',
      features: [
        { name: 'Unlimited properties', included: true },
        { name: 'All Growth features', included: true },
        { name: 'Compliance automation', included: true, premium: true },
        { name: 'Tax-ready reporting', included: true },
        { name: 'Custom branding', included: true },
        { name: 'Dedicated account manager', included: true },
        { name: 'Advanced integrations', included: true },
        { name: 'Multi-user permissions', included: true },
        { name: 'White-label reseller rights', included: true, premium: true },
        { name: 'Custom development', included: true, premium: true }
      ]
    }
  ];

  const currentPlanData = plans.find(p => p.id === currentPlan);
  const propertyUsagePercent = currentPlanData ? (usage.currentProperties / currentPlanData.maxProperties) * 100 : 0;
  const unitUsagePercent = currentPlanData ? (usage.currentUnits / currentPlanData.maxUnits) * 100 : 0;

  const handlePlanChange = (planId: string) => {
    if (planId === currentPlan) return;
    
    // In a real app, this would integrate with Stripe/payment processor
    toast.success(`Upgrading to ${plans.find(p => p.id === planId)?.name} plan...`);
    setCurrentPlan(planId);
  };

  const getYearlySavings = (monthlyPrice: number) => {
    const yearlyPrice = monthlyPrice * 10; // 2 months free
    const monthlyCost = monthlyPrice * 12;
    return monthlyCost - yearlyPrice;
  };

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-semibold">Choose Your Plan</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Scale your property management business with the right plan for your needs
        </p>
      </div>

      {/* Current Usage Overview */}
      {currentPlan !== 'free' && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Current Usage & Revenue</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Properties</span>
                  <span className="text-sm font-medium">
                    {usage.currentProperties}/{currentPlanData?.maxProperties === 999 ? '∞' : currentPlanData?.maxProperties}
                  </span>
                </div>
                <Progress value={Math.min(propertyUsagePercent, 100)} className="h-2" />
                {propertyUsagePercent > 80 && (
                  <p className="text-xs text-warning">Consider upgrading soon</p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Units</span>
                  <span className="text-sm font-medium">
                    {usage.currentUnits}/{currentPlanData?.maxUnits === 999 ? '∞' : currentPlanData?.maxUnits}
                  </span>
                </div>
                <Progress value={Math.min(unitUsagePercent, 100)} className="h-2" />
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Screening Revenue</p>
                <p className="text-xl font-semibold text-success">
                  ${usage.screeningRevenue.toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground">This month</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground">Marketplace Commissions</p>
                <p className="text-xl font-semibold text-success">
                  ${usage.marketplaceCommissions.toFixed(2)}
                </p>
                <p className="text-xs text-muted-foreground">This month</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Billing Toggle */}
      <div className="flex items-center justify-center space-x-4">
        <span className={billingPeriod === 'monthly' ? 'font-medium' : 'text-muted-foreground'}>
          Monthly
        </span>
        <Switch 
          checked={billingPeriod === 'yearly'} 
          onCheckedChange={(checked) => setBillingPeriod(checked ? 'yearly' : 'monthly')}
        />
        <span className={billingPeriod === 'yearly' ? 'font-medium' : 'text-muted-foreground'}>
          Yearly
        </span>
        {billingPeriod === 'yearly' && (
          <Badge className="bg-success text-success-foreground">
            Save up to 2 months
          </Badge>
        )}
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {plans.map((plan) => (
          <Card 
            key={plan.id}
            className={`relative ${
              plan.popular ? 'ring-2 ring-primary shadow-lg' : ''
            } ${
              currentPlan === plan.id ? 'ring-2 ring-success' : ''
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">
                  Most Popular
                </Badge>
              </div>
            )}
            
            {currentPlan === plan.id && (
              <div className="absolute top-4 right-4">
                <Badge className="bg-success text-success-foreground">
                  Current Plan
                </Badge>
              </div>
            )}

            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription className="text-sm">{plan.description}</CardDescription>
              
              <div className="mt-4">
                <span className="text-4xl font-bold">
                  ${plan.price}
                </span>
                <span className="text-muted-foreground">
                  /{plan.period === 'yearly' ? 'year' : 'month'}
                </span>
                
                {billingPeriod === 'yearly' && plan.price > 0 && (
                  <p className="text-sm text-success mt-1">
                    Save ${getYearlySavings(plan.price / 10)} per year
                  </p>
                )}
              </div>

              <div className="text-sm text-muted-foreground mt-2">
                Up to {plan.maxProperties === 999 ? 'unlimited' : plan.maxProperties} properties
                {' • '}
                {plan.maxUnits === 999 ? 'unlimited' : plan.maxUnits} units
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="space-y-3">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    {feature.included ? (
                      <Check className="h-4 w-4 text-success" />
                    ) : (
                      <X className="h-4 w-4 text-muted-foreground" />
                    )}
                    <span className={`text-sm ${
                      feature.included ? '' : 'text-muted-foreground'
                    }`}>
                      {feature.name}
                      {feature.premium && feature.included && (
                        <Crown className="h-3 w-3 inline ml-1 text-warning" />
                      )}
                    </span>
                  </div>
                ))}
              </div>

              <Button 
                className={`w-full mt-6 ${
                  currentPlan === plan.id 
                    ? 'bg-success hover:bg-success/90' 
                    : plan.popular 
                      ? 'bg-primary hover:bg-primary/90' 
                      : 'bg-secondary hover:bg-secondary/90 text-secondary-foreground'
                }`}
                onClick={() => handlePlanChange(plan.id)}
                disabled={currentPlan === plan.id}
              >
                {currentPlan === plan.id ? (
                  'Current Plan'
                ) : currentPlan === 'free' || plans.findIndex(p => p.id === currentPlan) < plans.findIndex(p => p.id === plan.id) ? (
                  'Upgrade'
                ) : (
                  'Downgrade'
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Payment Processing Fees */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <CreditCard className="h-5 w-5" />
            <span>Payment Processing</span>
          </CardTitle>
          <CardDescription>
            Transparent pricing for payment collection services
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 border rounded-lg">
              <div className="text-success text-2xl font-bold mb-2">FREE</div>
              <h4 className="font-medium mb-2">ACH Bank Transfers</h4>
              <p className="text-sm text-muted-foreground">
                Standard bank-to-bank transfers (3-5 business days)
              </p>
            </div>

            <div className="text-center p-4 border rounded-lg">
              <div className="text-primary text-2xl font-bold mb-2">1.5%</div>
              <h4 className="font-medium mb-2">Instant Payouts</h4>
              <p className="text-sm text-muted-foreground">
                Same-day transfers to your bank account
              </p>
            </div>

            <div className="text-center p-4 border rounded-lg">
              <div className="text-primary text-2xl font-bold mb-2">2.9%</div>
              <h4 className="font-medium mb-2">Credit/Debit Cards</h4>
              <p className="text-sm text-muted-foreground">
                Accept card payments from tenants
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Enterprise/Custom Solutions */}
      <Card className="bg-gradient-to-r from-primary/10 to-success/10 border-primary/20">
        <CardContent className="p-8 text-center">
          <Shield className="h-12 w-12 mx-auto mb-4 text-primary" />
          <h3 className="text-2xl font-semibold mb-4">Enterprise & White-Label Solutions</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Need custom features, white-label options, or managing 50+ properties? 
            Our enterprise solutions include dedicated support, custom integrations, and reseller programs.
          </p>
          <div className="flex justify-center space-x-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Contact Sales
            </Button>
            <Button size="lg" variant="outline">
              Schedule Demo
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Revenue Sharing Info */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Revenue Opportunities</CardTitle>
          <CardDescription>
            Earn extra income through our platform features
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start space-x-3">
              <DollarSign className="h-5 w-5 text-success mt-1" />
              <div>
                <h4 className="font-medium">Tenant Screening Revenue</h4>
                <p className="text-sm text-muted-foreground">
                  Earn $25-$50 per screening report. Tenants pay directly, you keep the revenue.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Users className="h-5 w-5 text-success mt-1" />
              <div>
                <h4 className="font-medium">Vendor Marketplace Commissions</h4>
                <p className="text-sm text-muted-foreground">
                  Earn 3-5% commission on maintenance and services booked through our marketplace.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
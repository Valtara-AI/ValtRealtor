"use client";
import { ArrowRight, BarChart3, Building2, CheckCircle, CreditCard, FileText, Star, Users, Wrench } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { ThemeToggle } from '../ui/theme-toggle';

export function Homepage() {
  const router = useRouter();
  const features = [
    {
      icon: Building2,
      title: 'Property Management',
      description: 'Manage multiple properties with detailed tracking and analytics'
    },
    {
      icon: Users,
      title: 'Tenant Screening',
      description: 'Comprehensive background checks and credit reports'
    },
    {
      icon: Wrench,
      title: 'Maintenance Marketplace',
      description: 'Connect with verified vendors and track work orders'
    },
    {
      icon: CreditCard,
      title: 'ACH Rent Collection',
      description: 'Automated rent collection with direct bank transfers'
    },
    {
      icon: FileText,
      title: 'E-Signature Leases',
      description: 'Digital lease management with electronic signatures'
    },
    {
      icon: BarChart3,
      title: 'Financial Reports',
      description: 'Automated bookkeeping and detailed financial insights'
    }
  ];

  // Illustrative personas, not real customers — see disclosure in the section below.
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Property Owner',
      properties: '12 Units',
      rating: 5,
      comment: 'ValtRealtor has simplified my property management completely. The automated rent collection alone saves me hours every month.'
    },
    {
      name: 'Mike Chen',
      role: 'Real Estate Investor',
      properties: '25 Units',
      rating: 5,
      comment: 'The maintenance marketplace is a game-changer. I can find reliable vendors quickly and track all work orders in one place.'
    },
    {
      name: 'Lisa Rodriguez',
      role: 'Landlord',
      properties: '8 Units',
      rating: 5,
      comment: 'The financial reporting feature has made tax season so much easier. Everything is organized and ready to go.'
    }
  ];

  const stats = [
    { value: '12-Point', label: 'Tenant Screening Checks' },
    { value: '4', label: 'Payment Methods Tracked' },
    { value: '5', label: 'Auto-Categorized Expense Types' },
    { value: '4', label: 'Lease Status States Tracked' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card backdrop-blur sticky top-0 z-50">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <img src="/assets/Valtara_AI_Logo.svg" alt="Valtara AI" className="h-8 w-8 object-contain" />
            <span className="font-bold text-xl text-foreground">ValtRealtor</span>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            {/* Theme toggle */}
            <ThemeToggle />
            <Button variant="ghost" onClick={() => router.push('/login')}>
              Sign In
            </Button>
            <Button className="bg-primary text-primary-foreground" onClick={() => router.push('/signup')}>
              <span className="hidden sm:inline">Get Started Free</span>
              <span className="sm:hidden">Get Started</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-success/10 text-success border-success/20">
                  6 Tools. One Dashboard.
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Rent, Tenants, and Maintenance{' '}
                  <span className="text-success">In One Dashboard</span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg">
                  ValtRealtor replaces the spreadsheets and email chains landlords use to track rent, tenants, and maintenance — with ACH rent collection, background-checked tenant screening, a maintenance vendor marketplace, e-signature leases, and financial reports, all in one dashboard.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-success hover:bg-success/90"
                  onClick={() => router.push('/signup')}
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" size="lg" onClick={() => router.push('/signup')}>
                  Watch Demo
                </Button>
              </div>
              <div className="flex items-center space-x-8 pt-4">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-success" />
                  <span className="text-sm">No setup fees</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-success" />
                  <span className="text-sm">Cancel anytime</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1558203728-00f45181dd84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHx8cHJvcGVydHklMjBtYW5hZ2VtZW50JTIwYnVpbGRpbmclMjBleHRlcmlvcnxlbnwxfHx8fDE3NTg3NzI0MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern property management building"
                className="w-full h-[500px] object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

  {/* Stats Section - use theme primary in light, fixed brand color in dark for consistency */}
  <section className="py-16 bg-primary text-primary-foreground dark:bg-[#0B2240] dark:text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="text-3xl lg:text-4xl font-bold tracking-tight drop-shadow-sm">{stat.value}</div>
                <div className="text-sm text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              What's Actually Included
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Six tools built around what independent landlords do every month — not a bundle of add-ons you'll never open.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 hover:border-success/20 transition-colors">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                    <feature.icon className="h-6 w-6 text-success" />
                  </div>
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Built for Landlords Managing a Few Units to a Few Dozen
            </h2>
            <p className="text-xl text-muted-foreground">
              Illustrative examples — not real customer accounts
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-warning text-warning" />
                    ))}
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.comment}"</p>
                  <div className="pt-4 border-t">
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role} • {testimonial.properties}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

  {/* CTA Section - variable-based in light, fixed brand color in dark */}
  <section className="py-20 bg-primary text-primary-foreground dark:bg-[#0B2240] dark:text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl lg:text-4xl font-bold">
              See It Work With Your Own Properties
            </h2>
            <p className="text-xl text-white/85">
              Add a unit, run a tenant screening, or send a lease for signature. No credit card required to start.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-success hover:bg-success/90 text-success-foreground shadow"
                onClick={() => router.push('/signup')}
              >
                Start Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 dark:border-white/40 dark:text-white dark:hover:bg-white/10"
                onClick={() => router.push('/signup')}
              >
                Schedule Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <img src="/assets/Valtara_AI_Logo.svg" alt="Valtara AI" className="h-6 w-6 object-contain" />
                <span className="font-bold text-lg text-primary">ValtRealtor</span>
              </div>
              <p className="text-muted-foreground">
                Rent collection, tenant screening, maintenance, and leases for landlords who manage their own properties.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <div className="space-y-2 text-muted-foreground">
                <div>Features</div>
                <div>Pricing</div>
                <div>Integrations</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <div className="space-y-2 text-muted-foreground">
                <div>Help Center</div>
                <div>Contact Us</div>
                <div>API Docs</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <div className="space-y-2 text-muted-foreground">
                <div>About</div>
                <div>Blog</div>
                <div>Careers</div>
              </div>
            </div>
          </div>
          <div className="pt-8 mt-8 border-t text-center text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Valtara Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
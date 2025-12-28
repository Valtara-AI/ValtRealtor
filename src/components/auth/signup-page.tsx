"use client";
import { AlertCircle, ArrowLeft, CheckCircle, Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { signupRateLimiter } from '../../lib/rate-limiter';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Separator } from '../ui/separator';

export function SignupPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    companyName: '',
    propertyCount: '',
    acceptTerms: false,
    acceptMarketing: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [rateLimitInfo, setRateLimitInfo] = useState<{ blocked: boolean; message: string; retryAfter: number | null }>({
    blocked: false,
    message: '',
    retryAfter: null
  });

  // Check rate limit on mount using IP-based identifier (simulated with a constant for client-side)
  useEffect(() => {
    const identifier = 'signup_attempt'; // In production, use IP from server
    const status = signupRateLimiter.check(identifier);
    setRateLimitInfo({
      blocked: !status.allowed,
      message: status.message,
      retryAfter: status.retryAfter
    });
  }, []);

  // Countdown timer for lockout
  useEffect(() => {
    if (rateLimitInfo.retryAfter && rateLimitInfo.retryAfter > 0) {
      const timer = setInterval(() => {
        setRateLimitInfo(prev => {
          if (!prev.retryAfter || prev.retryAfter <= 1000) {
            const status = signupRateLimiter.check('signup_attempt');
            return {
              blocked: !status.allowed,
              message: status.message,
              retryAfter: status.retryAfter
            };
          }
          const newRetryAfter = prev.retryAfter - 1000;
          const minutes = Math.ceil(newRetryAfter / 1000 / 60);
          return {
            ...prev,
            retryAfter: newRetryAfter,
            message: `Too many signup attempts. Please try again in ${minutes} minute${minutes > 1 ? 's' : ''}.`
          };
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [rateLimitInfo.retryAfter]);

  const handleChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Check rate limit before attempting signup
    const identifier = 'signup_attempt';
    const rateLimitStatus = signupRateLimiter.check(identifier);
    if (!rateLimitStatus.allowed) {
      setRateLimitInfo({
        blocked: true,
        message: rateLimitStatus.message,
        retryAfter: rateLimitStatus.retryAfter
      });
      return;
    }

    // Validate passwords match
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    // Validate password strength
    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    setIsLoading(true);
    
    // Simulate signup process
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Record the signup attempt (successful or not, to prevent spam)
    signupRateLimiter.recordFailure(identifier);
    
    // Update rate limit status
    const newStatus = signupRateLimiter.check(identifier);
    if (newStatus.message && !newStatus.allowed) {
      setRateLimitInfo({
        blocked: !newStatus.allowed,
        message: newStatus.message,
        retryAfter: newStatus.retryAfter
      });
    }
    
    setIsLoading(false);
    // after successful signup, navigate into the app
    router.push('/app');
  };

  const benefits = [
    'Free 14-day trial with no credit card required',
    'Complete property management suite',
    'Automated rent collection and ACH payments',
    'Tenant screening and background checks',
    'Maintenance marketplace with verified vendors',
    'E-signature lease management',
    'Comprehensive financial reporting',
    '24/7 customer support'
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Signup Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          {/* Header */}
            <div className="space-y-2">
            <Button 
              variant="ghost" 
              className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground"
              onClick={() => router.push('/')}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to home
            </Button>
            <div className="flex items-center space-x-2">
              <img src="/assets/Valtara_AI_Logo.svg" alt="Valtara AI" className="h-8 w-8 object-contain" />
              <span className="font-bold text-2xl text-primary">ValtRealtor</span>
            </div>
          </div>

          <Card className="border-2">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl">Start your free trial</CardTitle>
              <CardDescription>
                Join thousands of property owners managing their rentals with ValtRealtor
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Rate Limit Warning */}
              {rateLimitInfo.blocked && (
                <Alert variant="destructive">
                  <ShieldAlert className="h-4 w-4" />
                  <AlertTitle>Signup Temporarily Blocked</AlertTitle>
                  <AlertDescription>
                    {rateLimitInfo.message}
                  </AlertDescription>
                </Alert>
              )}

              {/* Error Alert */}
              {error && !rateLimitInfo.blocked && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              {/* Warning when attempts are running low */}
              {rateLimitInfo.message && !rateLimitInfo.blocked && (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{rateLimitInfo.message}</AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First name</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      value={formData.firstName}
                      onChange={(e) => handleChange('firstName', e.target.value)}
                      required
                      className="bg-input-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last name</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      value={formData.lastName}
                      onChange={(e) => handleChange('lastName', e.target.value)}
                      required
                      className="bg-input-background"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    required
                    className="bg-input-background"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="companyName">Company name (optional)</Label>
                  <Input
                    id="companyName"
                    placeholder="ABC Properties"
                    value={formData.companyName}
                    onChange={(e) => handleChange('companyName', e.target.value)}
                    className="bg-input-background"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="propertyCount">How many properties do you manage?</Label>
                  <Select value={formData.propertyCount} onValueChange={(value) => handleChange('propertyCount', value)}>
                    <SelectTrigger className="bg-input-background">
                      <SelectValue placeholder="Select property count" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-5">1-5 properties</SelectItem>
                      <SelectItem value="6-10">6-10 properties</SelectItem>
                      <SelectItem value="11-25">11-25 properties</SelectItem>
                      <SelectItem value="26-50">26-50 properties</SelectItem>
                      <SelectItem value="50+">50+ properties</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={(e) => handleChange('password', e.target.value)}
                      required
                      className="bg-input-background pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm password</Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleChange('confirmPassword', e.target.value)}
                      required
                      className="bg-input-background pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <Eye className="h-4 w-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start space-x-2">
                    <Checkbox 
                      id="terms" 
                      checked={formData.acceptTerms}
                      onCheckedChange={(checked) => handleChange('acceptTerms', checked as boolean)}
                      required
                    />
                    <Label htmlFor="terms" className="text-sm leading-4">
                      I agree to the{' '}
                      <Button variant="link" className="p-0 h-auto text-sm underline">
                        Terms of Service
                      </Button>{' '}
                      and{' '}
                      <Button variant="link" className="p-0 h-auto text-sm underline">
                        Privacy Policy
                      </Button>
                    </Label>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Checkbox 
                      id="marketing" 
                      checked={formData.acceptMarketing}
                      onCheckedChange={(checked) => handleChange('acceptMarketing', checked as boolean)}
                    />
                    <Label htmlFor="marketing" className="text-sm leading-4">
                      I'd like to receive helpful tips and product updates via email
                    </Label>
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-success hover:bg-success/90" 
                  disabled={isLoading || rateLimitInfo.blocked}
                >
                  {isLoading ? 'Creating account...' : rateLimitInfo.blocked ? 'Temporarily Blocked' : 'Start free trial'}
                </Button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <Separator className="w-full" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">
                    Or continue with
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="bg-input-background">
                  <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Google
                </Button>
                <Button variant="outline" className="bg-input-background">
                  <svg className="h-4 w-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.024-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.748-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/>
                  </svg>
                  Microsoft
                </Button>
              </div>

              <div className="text-center text-sm">
                <span className="text-muted-foreground">Already have an account? </span>
                <Button 
                  variant="link" 
                  className="p-0 h-auto font-semibold"
                  onClick={() => router.push('/login')}
                >
                  Sign in
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right Panel - Benefits */}
      <div className="hidden lg:flex flex-1 bg-success/5 items-center justify-center p-8">
        <div className="max-w-md space-y-6">
            <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto">
              <img src="/assets/Valtara_AI_Logo.svg" alt="Valtara AI" className="h-8 w-8 object-contain text-white" />
            </div>
            <h3 className="text-2xl font-semibold">
              Everything you need to succeed
            </h3>
            <p className="text-muted-foreground">
              Join thousands of property owners who trust ValtRealtor to manage their rental business
            </p>
          </div>

          <div className="space-y-3">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                <span className="text-sm">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="bg-white p-4 rounded-lg border">
            <div className="text-center space-y-2">
              <div className="font-semibold">Start your free trial today</div>
              <div className="text-sm text-muted-foreground">
                No credit card required • Cancel anytime
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
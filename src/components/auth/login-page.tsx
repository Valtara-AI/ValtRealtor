"use client";
import { AlertCircle, ArrowLeft, Eye, EyeOff, ShieldAlert } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { loginRateLimiter } from '../../lib/rate-limiter';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Checkbox } from '../ui/checkbox';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';

export function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [rateLimitInfo, setRateLimitInfo] = useState<{ blocked: boolean; message: string; retryAfter: number | null }>({
    blocked: false,
    message: '',
    retryAfter: null
  });

  // Check rate limit status on component mount and email change
  useEffect(() => {
    if (email) {
      const status = loginRateLimiter.check(email.toLowerCase());
      setRateLimitInfo({
        blocked: !status.allowed,
        message: status.message,
        retryAfter: status.retryAfter
      });
    }
  }, [email]);

  // Countdown timer for lockout
  useEffect(() => {
    if (rateLimitInfo.retryAfter && rateLimitInfo.retryAfter > 0) {
      const timer = setInterval(() => {
        setRateLimitInfo(prev => {
          if (!prev.retryAfter || prev.retryAfter <= 1000) {
            // Lockout expired, re-check status
            if (email) {
              const status = loginRateLimiter.check(email.toLowerCase());
              return {
                blocked: !status.allowed,
                message: status.message,
                retryAfter: status.retryAfter
              };
            }
            return { blocked: false, message: '', retryAfter: null };
          }
          const newRetryAfter = prev.retryAfter - 1000;
          const minutes = Math.ceil(newRetryAfter / 1000 / 60);
          return {
            ...prev,
            retryAfter: newRetryAfter,
            message: `Too many attempts. Please try again in ${minutes} minute${minutes > 1 ? 's' : ''}.`
          };
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [rateLimitInfo.retryAfter, email]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Check rate limit before attempting login
    const rateLimitStatus = loginRateLimiter.check(email.toLowerCase());
    if (!rateLimitStatus.allowed) {
      setRateLimitInfo({
        blocked: true,
        message: rateLimitStatus.message,
        retryAfter: rateLimitStatus.retryAfter
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate login process
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // TODO: Replace with actual authentication
    // For demo purposes, simulate success. In real app, check credentials here.
    const loginSuccess = true; // This should come from your auth API
    
    if (loginSuccess) {
      // Clear rate limit on successful login
      loginRateLimiter.recordSuccess(email.toLowerCase());
      setIsLoading(false);
      router.push('/app');
    } else {
      // Record failed attempt
      loginRateLimiter.recordFailure(email.toLowerCase());
      const newStatus = loginRateLimiter.check(email.toLowerCase());
      setRateLimitInfo({
        blocked: !newStatus.allowed,
        message: newStatus.message,
        retryAfter: newStatus.retryAfter
      });
      setError('Invalid email or password. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Login Form */}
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
              <CardTitle className="text-2xl">Welcome back</CardTitle>
              <CardDescription>
                Sign in to your account to continue managing your properties
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Rate Limit Warning */}
              {rateLimitInfo.blocked && (
                <Alert variant="destructive">
                  <ShieldAlert className="h-4 w-4" />
                  <AlertTitle>Account Temporarily Locked</AlertTitle>
                  <AlertDescription>
                    {rateLimitInfo.message}
                  </AlertDescription>
                </Alert>
              )}

              {/* Login Error */}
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
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-input-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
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
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="remember" 
                      checked={rememberMe}
                      onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                    />
                    <Label htmlFor="remember" className="text-sm">
                      Remember me
                    </Label>
                  </div>
                  <Button variant="link" className="p-0 h-auto text-sm">
                    Forgot password?
                  </Button>
                </div>
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isLoading || rateLimitInfo.blocked}
                >
                  {isLoading ? 'Signing in...' : rateLimitInfo.blocked ? 'Locked' : 'Sign in'}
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
                <span className="text-muted-foreground">Don't have an account? </span>
                <Button 
                  variant="link" 
                  className="p-0 h-auto font-semibold"
                  onClick={() => router.push('/signup')}
                >
                  Sign up
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="text-center text-xs text-muted-foreground">
            By signing in, you agree to our{' '}
            <Button variant="link" className="p-0 h-auto text-xs">
              Terms of Service
            </Button>{' '}
            and{' '}
            <Button variant="link" className="p-0 h-auto text-xs">
              Privacy Policy
            </Button>
          </div>
        </div>
      </div>

      {/* Right Panel - Image */}
      <div className="hidden lg:flex flex-1 bg-primary/5 items-center justify-center p-8">
        <div className="max-w-md text-center space-y-6">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1661239804793-e3af2b93101c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwcm9wZXJ0eSUyMG1hbmFnZW1lbnQlMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzU4NzcxNDkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Property management dashboard"
            className="w-full h-64 object-cover rounded-lg shadow-lg"
          />
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">
              "ValtRealtor has transformed how I manage my properties"
            </h3>
            <p className="text-muted-foreground">
              "The automated rent collection and maintenance tracking have saved me countless hours every month."
            </p>
            <div className="text-sm">
              <div className="font-medium">Sarah Johnson</div>
              <div className="text-muted-foreground">Property Owner, 12 Units</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
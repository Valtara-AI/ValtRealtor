"use client";

import {
  AlertTriangle,
  ArrowUp,
  Building2,
  Crown,
  Lock,
  Users,
  X
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Alert, AlertDescription } from '../ui/alert';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Progress } from '../ui/progress';

interface PlanLimits {
  properties: number;
  units: number;
  tenants: number;
  leases: number;
  maintenanceRequests: number;
  features: {
    advancedReporting: boolean;
    bulkOperations: boolean;
    apiAccess: boolean;
    customBranding: boolean;
    complianceAutomation: boolean;
    whiteLabel: boolean;
  };
}

interface CurrentUsage {
  properties: number;
  units: number;
  tenants: number;
  leases: number;
  maintenanceRequests: number;
}

interface UsageLimitsProps {
  currentPlan: 'free' | 'starter' | 'growth' | 'pro';
  onUpgrade: () => void;
}

export function UsageLimits({ currentPlan, onUpgrade }: UsageLimitsProps) {
  const [usage, setUsage] = useState<CurrentUsage>({
    properties: 8,
    units: 23,
    tenants: 31,
    leases: 28,
    maintenanceRequests: 156
  });

  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [limitReached, setLimitReached] = useState<string | null>(null);

  const planLimits: Record<string, PlanLimits> = {
    free: {
      properties: 1,
      units: 1,
      tenants: 2,
      leases: 2,
      maintenanceRequests: 10,
      features: {
        advancedReporting: false,
        bulkOperations: false,
        apiAccess: false,
        customBranding: false,
        complianceAutomation: false,
        whiteLabel: false
      }
    },
    starter: {
      properties: 5,
      units: 15,
      tenants: 25,
      leases: 20,
      maintenanceRequests: 100,
      features: {
        advancedReporting: false,
        bulkOperations: false,
        apiAccess: false,
        customBranding: false,
        complianceAutomation: false,
        whiteLabel: false
      }
    },
    growth: {
      properties: 25,
      units: 100,
      tenants: 150,
      leases: 120,
      maintenanceRequests: 500,
      features: {
        advancedReporting: true,
        bulkOperations: true,
        apiAccess: true,
        customBranding: false,
        complianceAutomation: false,
        whiteLabel: false
      }
    },
    pro: {
      properties: 999,
      units: 999,
      tenants: 999,
      leases: 999,
      maintenanceRequests: 999,
      features: {
        advancedReporting: true,
        bulkOperations: true,
        apiAccess: true,
        customBranding: true,
        complianceAutomation: true,
        whiteLabel: true
      }
    }
  };

  const limits = planLimits[currentPlan];

  const getUsagePercent = (current: number, limit: number) => {
    if (limit === 999) return 0; // Unlimited
    return (current / limit) * 100;
  };

  const isNearLimit = (current: number, limit: number) => {
    if (limit === 999) return false;
    return getUsagePercent(current, limit) >= 80;
  };

  const isAtLimit = (current: number, limit: number) => {
    if (limit === 999) return false;
    return current >= limit;
  };

  const checkForLimitViolations = () => {
    if (isAtLimit(usage.properties, limits.properties)) {
      setLimitReached('properties');
      return;
    }
    if (isAtLimit(usage.units, limits.units)) {
      setLimitReached('units');
      return;
    }
    if (isAtLimit(usage.tenants, limits.tenants)) {
      setLimitReached('tenants');
      return;
    }
    setLimitReached(null);
  };

  useEffect(() => {
    checkForLimitViolations();
  }, [usage, limits]);

  const handleFeatureBlock = (featureName: string) => {
    toast.error(`${featureName} is available in higher-tier plans`);
    setShowUpgradeModal(true);
  };

  const UsageCard = ({ 
    title, 
    current, 
    limit, 
    icon: Icon, 
    description 
  }: { 
    title: string; 
    current: number; 
    limit: number; 
    icon: any; 
    description: string;
  }) => (
    <Card className={`${isAtLimit(current, limit) ? 'border-destructive bg-destructive/5' : isNearLimit(current, limit) ? 'border-warning bg-warning/5' : ''}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <Icon className="h-4 w-4" />
            <span className="font-medium">{title}</span>
          </div>
          <span className="text-sm font-medium">
            {current}/{limit === 999 ? '∞' : limit}
          </span>
        </div>
        
        <Progress 
          value={Math.min(getUsagePercent(current, limit), 100)} 
          className={`h-2 mb-2 ${
            isAtLimit(current, limit) ? '[&>div]:bg-destructive' : 
            isNearLimit(current, limit) ? '[&>div]:bg-warning' : ''
          }`}
        />
        
        <p className="text-xs text-muted-foreground">{description}</p>
        
        {isAtLimit(current, limit) && (
          <Alert className="mt-2 border-destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription className="text-xs">
              Limit reached. Upgrade to add more {title.toLowerCase()}.
            </AlertDescription>
          </Alert>
        )}
        
        {isNearLimit(current, limit) && !isAtLimit(current, limit) && (
          <Alert className="mt-2 border-warning">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription className="text-xs">
              Approaching limit. Consider upgrading soon.
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );

  const FeatureGate = ({ 
    featureName, 
    enabled, 
    children 
  }: { 
    featureName: string; 
    enabled: boolean; 
    children: React.ReactNode;
  }) => {
    if (enabled) {
      return <>{children}</>;
    }

    return (
      <div className="relative opacity-50 pointer-events-none">
        {children}
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm rounded-lg">
          <Button 
            onClick={() => handleFeatureBlock(featureName)}
            className="pointer-events-auto"
          >
            <Crown className="h-4 w-4 mr-2" />
            Upgrade to Access
          </Button>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Usage Overview */}
      <div className="space-y-6">
        {/* Plan Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold capitalize">{currentPlan} Plan</h2>
            <p className="text-muted-foreground">Your current usage and limits</p>
          </div>
          <Button onClick={onUpgrade} className="bg-primary hover:bg-primary/90">
            <ArrowUp className="h-4 w-4 mr-2" />
            Upgrade Plan
          </Button>
        </div>

        {/* Critical Limit Alert */}
        {limitReached && (
          <Alert className="border-destructive bg-destructive/10">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Limit Reached:</strong> You've reached your {limitReached} limit. 
              Upgrade your plan to continue adding new {limitReached}.
              <Button 
                size="sm" 
                className="ml-2" 
                onClick={onUpgrade}
              >
                Upgrade Now
              </Button>
            </AlertDescription>
          </Alert>
        )}

        {/* Usage Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <UsageCard
            title="Properties"
            current={usage.properties}
            limit={limits.properties}
            icon={Building2}
            description="Total properties in your portfolio"
          />
          
          <UsageCard
            title="Units"
            current={usage.units}
            limit={limits.units}
            icon={Building2}
            description="Individual rental units managed"
          />
          
          <UsageCard
            title="Tenants"
            current={usage.tenants}
            limit={limits.tenants}
            icon={Users}
            description="Active tenant accounts"
          />
          
          <UsageCard
            title="Active Leases"
            current={usage.leases}
            limit={limits.leases}
            icon={Users}
            description="Current lease agreements"
          />
          
          <UsageCard
            title="Maintenance Requests"
            current={usage.maintenanceRequests}
            limit={limits.maintenanceRequests}
            icon={Users}
            description="Monthly maintenance tickets"
          />
        </div>

        {/* Feature Access */}
        <Card>
          <CardHeader>
            <CardTitle>Plan Features</CardTitle>
            <CardDescription>
              Available features in your current plan
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center justify-between">
                <span>Advanced Reporting</span>
                {limits.features.advancedReporting ? (
                  <Badge className="bg-success text-success-foreground">Included</Badge>
                ) : (
                  <Badge variant="outline">
                    <Lock className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span>Bulk Operations</span>
                {limits.features.bulkOperations ? (
                  <Badge className="bg-success text-success-foreground">Included</Badge>
                ) : (
                  <Badge variant="outline">
                    <Lock className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span>API Access</span>
                {limits.features.apiAccess ? (
                  <Badge className="bg-success text-success-foreground">Included</Badge>
                ) : (
                  <Badge variant="outline">
                    <Lock className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span>Custom Branding</span>
                {limits.features.customBranding ? (
                  <Badge className="bg-success text-success-foreground">Included</Badge>
                ) : (
                  <Badge variant="outline">
                    <Lock className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span>Compliance Automation</span>
                {limits.features.complianceAutomation ? (
                  <Badge className="bg-success text-success-foreground">Included</Badge>
                ) : (
                  <Badge variant="outline">
                    <Lock className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span>White-label Options</span>
                {limits.features.whiteLabel ? (
                  <Badge className="bg-success text-success-foreground">Included</Badge>
                ) : (
                  <Badge variant="outline">
                    <Lock className="h-3 w-3 mr-1" />
                    Premium
                  </Badge>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upgrade Modal */}
      <Dialog open={showUpgradeModal} onOpenChange={setShowUpgradeModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Crown className="h-5 w-5 text-warning" />
              <span>Upgrade Required</span>
            </DialogTitle>
            <DialogDescription>
              This feature is available in higher-tier plans. Upgrade to unlock advanced capabilities and remove usage limits.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="bg-muted/50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">What you'll get with an upgrade:</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• Higher property and unit limits</li>
                <li>• Advanced reporting and analytics</li>
                <li>• Priority customer support</li>
                <li>• API access and integrations</li>
              </ul>
            </div>
            
            <div className="flex space-x-2">
              <Button onClick={onUpgrade} className="flex-1">
                <ArrowUp className="h-4 w-4 mr-2" />
                View Plans
              </Button>
              <Button variant="outline" onClick={() => setShowUpgradeModal(false)}>
                <X className="h-4 w-4 mr-2" />
                Maybe Later
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

// (Removed duplicate named export to prevent TS redeclaration error)

// Higher-order component for feature gating
export function withFeatureGate<T extends object>(
  Component: React.ComponentType<T>,
  featureName: string,
  requiredPlan: 'starter' | 'growth' | 'pro',
  currentPlan: 'free' | 'starter' | 'growth' | 'pro'
) {
  const planHierarchy = ['free', 'starter', 'growth', 'pro'];
  const hasAccess = planHierarchy.indexOf(currentPlan) >= planHierarchy.indexOf(requiredPlan);

  return function GatedComponent(props: T) {
    if (hasAccess) {
      return <Component {...props} />;
    }

    return (
      <div className="relative opacity-50">
        <Component {...props} />
        <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm rounded-lg">
          <div className="text-center space-y-2">
            <Lock className="h-8 w-8 mx-auto text-muted-foreground" />
            <p className="font-medium">{featureName}</p>
            <p className="text-sm text-muted-foreground">
              Available in {requiredPlan}+ plans
            </p>
            <Button size="sm">
              <Crown className="h-4 w-4 mr-2" />
              Upgrade
            </Button>
          </div>
        </div>
      </div>
    );
  };
}
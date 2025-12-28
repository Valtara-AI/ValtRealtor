"use client";
import {
  AlertCircle,
  Building2,
  Calendar,
  DollarSign,
  Plus,
  Users,
  Wrench
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { StatusBadge } from '../ui/status-badge';
const summaryCards = [
  {
    title: 'Total Properties',
    value: '12',
    subtext: '3 vacant units',
    icon: Building2,
    iconColor: 'text-primary',
    bgColor: 'bg-primary/10',
  },
  {
    title: 'Monthly Revenue',
    value: '$14,400',
    subtext: '+8% from last month',
    icon: DollarSign,
    iconColor: 'text-success',
    bgColor: 'bg-success/10',
  },
  {
    title: 'Active Tenants',
    value: '45',
    subtext: '2 new this month',
    icon: Users,
    iconColor: 'text-warning',
    bgColor: 'bg-warning/10',
  },
  {
    title: 'Overdue Payments',
    value: '3',
    subtext: '$2,300 total',
    icon: AlertCircle,
    iconColor: 'text-destructive',
    bgColor: 'bg-destructive/10',
  },
];

const recentActivity = [
  {
    id: 1,
    type: 'payment',
    title: 'Rent payment received',
    description: 'Unit 3A - $1,200',
    time: '2 hours ago',
    status: 'paid' as const,
  },
  {
    id: 2,
    type: 'application',
    title: 'New rental application',
    description: 'Sarah Johnson - Unit 1B',
    time: '4 hours ago',
    status: 'pending' as const,
  },
  {
    id: 3,
    type: 'maintenance',
    title: 'Maintenance request',
    description: 'Leaky faucet - Unit 2C',
    time: '6 hours ago',
    status: 'maintenance' as const,
  },
  {
    id: 4,
    type: 'payment',
    title: 'Payment overdue',
    description: 'Unit 4A - $1,350',
    time: '1 day ago',
    status: 'overdue' as const,
  },
];

const upcomingTasks = [
  {
    id: 1,
    title: 'Property inspection',
    property: '123 Oak Street',
    date: 'Tomorrow at 10:00 AM',
    type: 'inspection',
  },
  {
    id: 2,
    title: 'Lease renewal due',
    property: '456 Pine Avenue - Unit 2B',
    date: 'In 3 days',
    type: 'lease',
  },
  {
    id: 3,
    title: 'Maintenance follow-up',
    property: '789 Elm Street - Unit 1A',
    date: 'This Friday',
    type: 'maintenance',
  },
];

type AppPage = 'dashboard' | 'properties' | 'tenants' | 'maintenance' | 'payments' | 'reports' | 'leases' | 'listings' | 'vendors' | 'tenant-portal' | 'profile' | 'subscription' | 'tenant-screening' | 'compliance' | 'settings';

export function DashboardPage() {
  const router = useRouter();

  const onNavigate = (page: string) => {
    if (!page) return;
    const allowed: Record<string, AppPage> = {
      'dashboard':'dashboard',
      'properties':'properties',
      'tenants':'tenants',
      'maintenance':'maintenance',
      'payments':'payments',
      'reports':'reports',
      'leases':'leases',
      'listings':'listings',
      'vendors':'vendors',
      'tenant-portal':'tenant-portal',
      'profile':'profile',
      'subscription':'subscription',
      'tenant-screening':'tenant-screening',
      'compliance':'compliance',
      'settings':'settings'
    };
    const mapped = allowed[page];
    if (!mapped) return;
    // Cast due to Next.js route template generic limitations at runtime
    router.push(`/app/${mapped}` as any);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaryCards.map((card, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">{card.title}</p>
                  <p className="text-2xl font-semibold">{card.value}</p>
                  <p className="text-xs text-muted-foreground">{card.subtext}</p>
                </div>
                <div className={`w-12 h-12 rounded-lg ${card.bgColor} flex items-center justify-center`}>
                  <card.icon className={`w-6 h-6 ${card.iconColor}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle>Recent Activity</CardTitle>
              <Button variant="ghost" size="sm">View All</Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-4 p-3 rounded-lg hover:bg-accent transition-colors">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="font-medium">{activity.title}</p>
                    <StatusBadge status={activity.status} />
                  </div>
                  <p className="text-sm text-muted-foreground">{activity.description}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card>
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle>Upcoming Tasks</CardTitle>
              <Button variant="ghost" size="sm">
                <Plus className="w-4 h-4 mr-2" />
                Add Task
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingTasks.map((task) => (
              <div key={task.id} className="flex items-start gap-4 p-3 rounded-lg hover:bg-accent transition-colors cursor-pointer">
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                  {task.type === 'inspection' && <Building2 className="w-4 h-4" />}
                  {task.type === 'lease' && <Calendar className="w-4 h-4" />}
                  {task.type === 'maintenance' && <Wrench className="w-4 h-4" />}
                </div>
                <div className="flex-1 space-y-1">
                  <p className="font-medium">{task.title}</p>
                  <p className="text-sm text-muted-foreground">{task.property}</p>
                  <p className="text-xs text-muted-foreground">{task.date}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button 
              variant="outline" 
              className="h-20 flex-col gap-2"
              onClick={() => onNavigate('properties')}
            >
              <Plus className="w-5 h-5" />
              Add Property
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex-col gap-2"
              onClick={() => onNavigate('tenants')}
            >
              <Users className="w-5 h-5" />
              Add Tenant
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex-col gap-2"
              onClick={() => onNavigate('payments')}
            >
              <DollarSign className="w-5 h-5" />
              Record Payment
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex-col gap-2"
              onClick={() => onNavigate('maintenance')}
            >
              <Wrench className="w-5 h-5" />
              Maintenance
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
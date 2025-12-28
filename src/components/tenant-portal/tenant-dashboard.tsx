"use client";

import {
    Bell,
    Camera,
    CheckCircle,
    CreditCard,
    DollarSign,
    Download,
    FileText,
    Home,
    Mail,
    MapPin,
    MessageSquare,
    Phone,
    Plus,
    Settings,
    Wrench
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Textarea } from '../ui/textarea';

interface PaymentHistory {
  id: string;
  date: string;
  amount: number;
  type: 'rent' | 'late_fee' | 'deposit' | 'utility';
  status: 'paid' | 'pending' | 'failed';
  method: string;
}

interface MaintenanceRequest {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high' | 'emergency';
  status: 'submitted' | 'in_progress' | 'completed' | 'scheduled';
  dateSubmitted: string;
  dateCompleted?: string;
  photos?: string[];
  vendorName?: string;
  estimatedCost?: number;
}

export function TenantDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isPaymentDialogOpen, setIsPaymentDialogOpen] = useState(false);
  const [isMaintenanceDialogOpen, setIsMaintenanceDialogOpen] = useState(false);
  const [newRequest, setNewRequest] = useState({
    title: '',
    category: '',
    priority: 'medium',
    description: '',
    photos: []
  });

  // Mock tenant data
  const tenantInfo = {
    name: 'Sarah Johnson',
    email: 'sarah.johnson@email.com',
    phone: '(555) 123-4567',
    apartment: 'Unit 4A',
    address: '123 Main St, New York, NY 10001',
    leaseStart: '2024-01-01',
    leaseEnd: '2024-12-31',
    rent: 2500,
    nextPayment: '2024-02-01',
    balance: 0
  };

  const paymentHistory: PaymentHistory[] = [
    {
      id: '1',
      date: '2024-01-01',
      amount: 2500,
      type: 'rent',
      status: 'paid',
      method: 'ACH Transfer'
    },
    {
      id: '2',
      date: '2023-12-01',
      amount: 2500,
      type: 'rent',
      status: 'paid',
      method: 'ACH Transfer'
    },
    {
      id: '3',
      date: '2023-12-01',
      amount: 100,
      type: 'utility',
      status: 'paid',
      method: 'Credit Card'
    }
  ];

  const maintenanceRequests: MaintenanceRequest[] = [
    {
      id: '1',
      title: 'Leaky Kitchen Faucet',
      description: 'The kitchen faucet has been dripping consistently for the past week.',
      category: 'plumbing',
      priority: 'medium',
      status: 'in_progress',
      dateSubmitted: '2024-01-20',
      vendorName: 'ABC Plumbing',
      estimatedCost: 150
    },
    {
      id: '2',
      title: 'Broken Light Fixture',
      description: 'Living room ceiling light fixture is not working.',
      category: 'electrical',
      priority: 'low',
      status: 'scheduled',
      dateSubmitted: '2024-01-18'
    },
    {
      id: '3',
      title: 'Air Conditioning Not Working',
      description: 'AC unit stopped working yesterday, apartment is getting very warm.',
      category: 'hvac',
      priority: 'high',
      status: 'completed',
      dateSubmitted: '2024-01-15',
      dateCompleted: '2024-01-16',
      vendorName: 'Cool Air HVAC'
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-success text-success-foreground">Paid</Badge>;
      case 'pending':
        return <Badge className="bg-warning text-warning-foreground">Pending</Badge>;
      case 'failed':
        return <Badge className="bg-destructive text-destructive-foreground">Failed</Badge>;
      case 'submitted':
        return <Badge className="bg-primary text-primary-foreground">Submitted</Badge>;
      case 'in_progress':
        return <Badge className="bg-warning text-warning-foreground">In Progress</Badge>;
      case 'completed':
        return <Badge className="bg-success text-success-foreground">Completed</Badge>;
      case 'scheduled':
        return <Badge className="bg-primary text-primary-foreground">Scheduled</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'emergency':
        return <Badge className="bg-destructive text-destructive-foreground">Emergency</Badge>;
      case 'high':
        return <Badge className="bg-warning text-warning-foreground">High</Badge>;
      case 'medium':
        return <Badge className="bg-primary text-primary-foreground">Medium</Badge>;
      case 'low':
        return <Badge variant="outline">Low</Badge>;
      default:
        return <Badge variant="outline">{priority}</Badge>;
    }
  };

  const handlePayment = () => {
    toast.success('Payment processed successfully');
    setIsPaymentDialogOpen(false);
  };

  const handleMaintenanceRequest = () => {
    console.log('Submitting maintenance request:', newRequest);
    toast.success('Maintenance request submitted successfully');
    setIsMaintenanceDialogOpen(false);
    setNewRequest({
      title: '',
      category: '',
      priority: 'medium',
      description: '',
      photos: []
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="flex h-16 items-center px-6">
          <div className="flex items-center space-x-4">
            <Home className="h-6 w-6 text-primary" />
            <div>
              <h1 className="font-semibold">Tenant Portal</h1>
              <p className="text-sm text-muted-foreground">{tenantInfo.apartment}</p>
            </div>
          </div>
          <div className="ml-auto flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
            <Avatar className="h-8 w-8">
              <AvatarImage src="" />
              <AvatarFallback>SJ</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Welcome Section */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Welcome back, {tenantInfo.name.split(' ')[0]}!</h2>
            <p className="text-muted-foreground">
              {tenantInfo.address}
            </p>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted-foreground">Next Payment Due</div>
            <div className="text-2xl font-semibold">{new Date(tenantInfo.nextPayment).toLocaleDateString()}</div>
            <div className="text-sm text-muted-foreground">${tenantInfo.rent.toLocaleString()}</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Dialog open={isPaymentDialogOpen} onOpenChange={setIsPaymentDialogOpen}>
            <DialogTrigger asChild>
              <Card className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="flex items-center space-x-4 p-6">
                  <div className="p-2 bg-success/10 rounded-lg">
                    <CreditCard className="h-6 w-6 text-success" />
                  </div>
                  <div>
                    <h3 className="font-medium">Pay Rent</h3>
                    <p className="text-sm text-muted-foreground">Make a payment</p>
                  </div>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Make Payment</DialogTitle>
                <DialogDescription>
                  Pay your rent and other charges securely
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Payment Type</Label>
                  <Select defaultValue="rent">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rent">Monthly Rent - ${tenantInfo.rent}</SelectItem>
                      <SelectItem value="utility">Utilities</SelectItem>
                      <SelectItem value="late_fee">Late Fee</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Payment Method</Label>
                  <Select defaultValue="ach">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ach">Bank Transfer (ACH) - No Fee</SelectItem>
                      <SelectItem value="card">Credit/Debit Card - 2.9% Fee</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsPaymentDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handlePayment} className="bg-success hover:bg-success/90">
                    Pay ${tenantInfo.rent}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isMaintenanceDialogOpen} onOpenChange={setIsMaintenanceDialogOpen}>
            <DialogTrigger asChild>
              <Card className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="flex items-center space-x-4 p-6">
                  <div className="p-2 bg-warning/10 rounded-lg">
                    <Wrench className="h-6 w-6 text-warning" />
                  </div>
                  <div>
                    <h3 className="font-medium">Request Maintenance</h3>
                    <p className="text-sm text-muted-foreground">Submit a repair request</p>
                  </div>
                </CardContent>
              </Card>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Submit Maintenance Request</DialogTitle>
                <DialogDescription>
                  Describe the issue and we'll get it fixed promptly
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Issue Title</Label>
                  <Input
                    id="title"
                    placeholder="Leaky kitchen faucet"
                    value={newRequest.title}
                    onChange={(e) => setNewRequest(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select value={newRequest.category} onValueChange={(value) => setNewRequest(prev => ({ ...prev, category: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="plumbing">Plumbing</SelectItem>
                        <SelectItem value="electrical">Electrical</SelectItem>
                        <SelectItem value="hvac">HVAC</SelectItem>
                        <SelectItem value="appliance">Appliance</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Priority</Label>
                    <Select value={newRequest.priority} onValueChange={(value) => setNewRequest(prev => ({ ...prev, priority: value }))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="emergency">Emergency</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Please describe the issue in detail..."
                    value={newRequest.description}
                    onChange={(e) => setNewRequest(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Photos (Optional)</Label>
                  <Button variant="outline" className="w-full">
                    <Camera className="h-4 w-4 mr-2" />
                    Add Photos
                  </Button>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsMaintenanceDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleMaintenanceRequest} className="bg-warning hover:bg-warning/90">
                    Submit Request
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="flex items-center space-x-4 p-6">
              <div className="p-2 bg-primary/10 rounded-lg">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-medium">Contact Landlord</h3>
                <p className="text-sm text-muted-foreground">Send a message</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="payments">Payment History</TabsTrigger>
            <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
            <TabsTrigger value="documents">Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Account Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Account Balance</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-success">${tenantInfo.balance}</div>
                  <p className="text-sm text-muted-foreground">No outstanding balance</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Lease Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Start Date</span>
                    <span className="text-sm">{new Date(tenantInfo.leaseStart).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">End Date</span>
                    <span className="text-sm">{new Date(tenantInfo.leaseEnd).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">Monthly Rent</span>
                    <span className="text-sm font-medium">${tenantInfo.rent}</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{tenantInfo.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{tenantInfo.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{tenantInfo.address}</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-success/10 rounded-full">
                      <CheckCircle className="h-4 w-4 text-success" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">January rent payment received</p>
                      <p className="text-xs text-muted-foreground">2 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-warning/10 rounded-full">
                      <Wrench className="h-4 w-4 text-warning" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Maintenance request submitted for kitchen faucet</p>
                      <p className="text-xs text-muted-foreground">3 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-primary/10 rounded-full">
                      <FileText className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Lease renewal notice available</p>
                      <p className="text-xs text-muted-foreground">1 week ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payments" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
                <CardDescription>
                  View your payment history and download receipts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentHistory.map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-4">
                        <div className="p-2 bg-primary/10 rounded-full">
                          <DollarSign className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">
                            {payment.type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(payment.date).toLocaleDateString()} • {payment.method}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">${payment.amount.toLocaleString()}</p>
                        <div className="flex items-center space-x-2">
                          {getStatusBadge(payment.status)}
                          <Button variant="ghost" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="maintenance" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Maintenance Requests</CardTitle>
                    <CardDescription>
                      Track your maintenance requests and their status
                    </CardDescription>
                  </div>
                  <Button onClick={() => setIsMaintenanceDialogOpen(true)} className="bg-warning hover:bg-warning/90">
                    <Plus className="h-4 w-4 mr-2" />
                    New Request
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {maintenanceRequests.map((request) => (
                    <div key={request.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium">{request.title}</h4>
                          <p className="text-sm text-muted-foreground">{request.description}</p>
                        </div>
                        <div className="flex space-x-2">
                          {getPriorityBadge(request.priority)}
                          {getStatusBadge(request.status)}
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center space-x-4">
                          <span>Submitted {new Date(request.dateSubmitted).toLocaleDateString()}</span>
                          {request.vendorName && <span>Assigned to {request.vendorName}</span>}
                        </div>
                        {request.estimatedCost && (
                          <span>Est. Cost: ${request.estimatedCost}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Documents</CardTitle>
                <CardDescription>
                  Access your lease agreement and other important documents
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <FileText className="h-8 w-8 text-primary" />
                      <div>
                        <p className="font-medium">Lease Agreement</p>
                        <p className="text-sm text-muted-foreground">Signed on {new Date(tenantInfo.leaseStart).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <FileText className="h-8 w-8 text-primary" />
                      <div>
                        <p className="font-medium">Move-in Inspection Report</p>
                        <p className="text-sm text-muted-foreground">Completed on {new Date(tenantInfo.leaseStart).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <FileText className="h-8 w-8 text-primary" />
                      <div>
                        <p className="font-medium">Tenant Handbook</p>
                        <p className="text-sm text-muted-foreground">Property guidelines and policies</p>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-2" />
                      Download
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
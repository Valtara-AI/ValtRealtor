"use client";

import {
    AlertTriangle,
    CheckCircle,
    Clock,
    DollarSign,
    Download,
    Eye,
    FileCheck,
    Mail,
    Phone,
    Share,
    Shield,
    Star,
    TrendingUp,
    User
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Alert, AlertDescription } from '../ui/alert';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Progress } from '../ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Textarea } from '../ui/textarea';

interface ScreeningApplication {
  id: string;
  propertyId: string;
  propertyAddress: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  status: 'pending_payment' | 'processing' | 'completed' | 'failed';
  createdAt: string;
  paidAt?: string;
  completedAt?: string;
  amount: number;
  revenue: number;
  reports: {
    creditScore?: number;
    backgroundCheck?: 'pass' | 'fail' | 'conditional';
    incomeVerification?: 'pass' | 'fail' | 'pending';
    rentalHistory?: 'pass' | 'fail' | 'pending';
  };
}

interface ScreeningPackage {
  id: string;
  name: string;
  price: number;
  revenue: number;
  features: string[];
  turnaroundTime: string;
  popular?: boolean;
}

export function ScreeningWorkflow() {
  const [activeTab, setActiveTab] = useState('applications');
  
  const [applications] = useState<ScreeningApplication[]>([
    {
      id: 'SCR-001',
      propertyId: 'PROP-123',
      propertyAddress: '123 Oak Street, Unit 2A',
      applicantName: 'Sarah Johnson',
      applicantEmail: 'sarah.johnson@email.com',
      applicantPhone: '(555) 123-4567',
      status: 'completed',
      createdAt: '2024-01-15T10:30:00Z',
      paidAt: '2024-01-15T10:35:00Z',
      completedAt: '2024-01-16T14:20:00Z',
      amount: 45.00,
      revenue: 45.00,
      reports: {
        creditScore: 720,
        backgroundCheck: 'pass',
        incomeVerification: 'pass',
        rentalHistory: 'pass'
      }
    },
    {
      id: 'SCR-002',
      propertyId: 'PROP-124',
      propertyAddress: '456 Pine Avenue, Unit 1B',
      applicantName: 'Michael Chen',
      applicantEmail: 'michael.chen@email.com',
      applicantPhone: '(555) 987-6543',
      status: 'processing',
      createdAt: '2024-01-20T15:45:00Z',
      paidAt: '2024-01-20T15:50:00Z',
      amount: 35.00,
      revenue: 35.00,
      reports: {
        creditScore: 650,
        backgroundCheck: 'conditional',
        incomeVerification: 'pending',
        rentalHistory: 'pending'
      }
    },
    {
      id: 'SCR-003',
      propertyId: 'PROP-125',
      propertyAddress: '789 Elm Street, Unit 3C',
      applicantName: 'Jessica Martinez',
      applicantEmail: 'jessica.martinez@email.com',
      applicantPhone: '(555) 456-7890',
      status: 'pending_payment',
      createdAt: '2024-01-22T09:15:00Z',
      amount: 45.00,
      revenue: 0,
      reports: {}
    }
  ]);

  const screeningPackages: ScreeningPackage[] = [
    {
      id: 'basic',
      name: 'Basic Screening',
      price: 25.00,
      revenue: 25.00,
      turnaroundTime: '24-48 hours',
      features: [
        'Credit Score & Report',
        'Identity Verification',
        'SSN Verification',
        'Basic Background Check'
      ]
    },
    {
      id: 'standard',
      name: 'Standard Screening',
      price: 35.00,
      revenue: 35.00,
      turnaroundTime: '24-48 hours',
      popular: true,
      features: [
        'Everything in Basic',
        'Criminal Background Check',
        'Eviction History',
        'Income Verification',
        'Employment Verification'
      ]
    },
    {
      id: 'comprehensive',
      name: 'Comprehensive Screening',
      price: 45.00,
      revenue: 45.00,
      turnaroundTime: '48-72 hours',
      features: [
        'Everything in Standard',
        'Rental History Verification',
        'Reference Checks',
        'Sex Offender Registry',
        'Bankruptcy Records',
        'Professional Report Summary'
      ]
    }
  ];

  const [newScreeningForm, setNewScreeningForm] = useState({
    propertyId: '',
    applicantName: '',
    applicantEmail: '',
    applicantPhone: '',
    packageId: 'standard',
    customMessage: ''
  });

  const totalRevenue = applications.reduce((sum, app) => sum + app.revenue, 0);
  const completedScreenings = applications.filter(app => app.status === 'completed').length;
  const averageRevenue = completedScreenings > 0 ? totalRevenue / completedScreenings : 0;

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending_payment':
        return <Badge variant="outline"><Clock className="h-3 w-3 mr-1" />Awaiting Payment</Badge>;
      case 'processing':
        return <Badge className="bg-warning text-warning-foreground"><Clock className="h-3 w-3 mr-1" />Processing</Badge>;
      case 'completed':
        return <Badge className="bg-success text-success-foreground"><CheckCircle className="h-3 w-3 mr-1" />Completed</Badge>;
      case 'failed':
        return <Badge className="bg-destructive text-destructive-foreground"><AlertTriangle className="h-3 w-3 mr-1" />Failed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 700) return 'text-success';
    if (score >= 600) return 'text-warning';
    return 'text-destructive';
  };

  const handleSendScreeningRequest = () => {
    // In a real app, this would send an email to the applicant with payment link
    toast.success('Screening request sent to applicant');
    setNewScreeningForm({
      propertyId: '',
      applicantName: '',
      applicantEmail: '',
      applicantPhone: '',
      packageId: 'standard',
      customMessage: ''
    });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Tenant Screening</h1>
          <p className="text-muted-foreground">
            Generate revenue with tenant-paid screening reports
          </p>
        </div>
      </div>

      {/* Revenue Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-success" />
              <div>
                <p className="text-sm text-muted-foreground">Total Revenue</p>
                <p className="text-2xl font-semibold">${totalRevenue.toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <FileCheck className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Completed</p>
                <p className="text-2xl font-semibold">{completedScreenings}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-success" />
              <div>
                <p className="text-sm text-muted-foreground">Avg Revenue</p>
                <p className="text-2xl font-semibold">${averageRevenue.toFixed(2)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-warning" />
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl font-semibold">
                  {applications.filter(app => app.status === 'pending_payment' || app.status === 'processing').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="applications">Applications</TabsTrigger>
          <TabsTrigger value="new-screening">New Screening</TabsTrigger>
          <TabsTrigger value="packages">Packages & Pricing</TabsTrigger>
          <TabsTrigger value="reports">Reports & Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="applications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Screening Applications</CardTitle>
              <CardDescription>
                Track the status of tenant screening applications
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {applications.map((application) => (
                  <div key={application.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{application.applicantName}</h4>
                        <p className="text-sm text-muted-foreground">{application.propertyAddress}</p>
                      </div>
                      <div className="text-right space-y-1">
                        {getStatusBadge(application.status)}
                        <p className="text-sm font-medium">${application.amount.toFixed(2)}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3">
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{application.applicantEmail}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{application.applicantPhone}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <FileCheck className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">ID: {application.id}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{new Date(application.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>

                    {application.status === 'completed' && application.reports && (
                      <div className="bg-muted/50 rounded-lg p-3">
                        <h5 className="font-medium mb-2">Screening Results</h5>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-sm">
                          {application.reports.creditScore && (
                            <div>
                              <span className="text-muted-foreground">Credit Score: </span>
                              <span className={`font-medium ${getScoreColor(application.reports.creditScore)}`}>
                                {application.reports.creditScore}
                              </span>
                            </div>
                          )}
                          {application.reports.backgroundCheck && (
                            <div>
                              <span className="text-muted-foreground">Background: </span>
                              <span className={`font-medium ${
                                application.reports.backgroundCheck === 'pass' ? 'text-success' :
                                application.reports.backgroundCheck === 'conditional' ? 'text-warning' : 'text-destructive'
                              }`}>
                                {application.reports.backgroundCheck}
                              </span>
                            </div>
                          )}
                          {application.reports.incomeVerification && (
                            <div>
                              <span className="text-muted-foreground">Income: </span>
                              <span className={`font-medium ${
                                application.reports.incomeVerification === 'pass' ? 'text-success' : 
                                application.reports.incomeVerification === 'pending' ? 'text-warning' : 'text-destructive'
                              }`}>
                                {application.reports.incomeVerification}
                              </span>
                            </div>
                          )}
                          {application.reports.rentalHistory && (
                            <div>
                              <span className="text-muted-foreground">Rental History: </span>
                              <span className={`font-medium ${
                                application.reports.rentalHistory === 'pass' ? 'text-success' : 
                                application.reports.rentalHistory === 'pending' ? 'text-warning' : 'text-destructive'
                              }`}>
                                {application.reports.rentalHistory}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="flex justify-end space-x-2 mt-3">
                      {application.status === 'completed' && (
                        <>
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4 mr-1" />
                            View Report
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="h-4 w-4 mr-1" />
                            Download
                          </Button>
                        </>
                      )}
                      {application.status === 'pending_payment' && (
                        <Button size="sm">
                          <Share className="h-4 w-4 mr-1" />
                          Resend Link
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="new-screening" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Request New Tenant Screening</CardTitle>
              <CardDescription>
                Send a screening request to a prospective tenant. They'll pay directly and you keep the revenue.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="property">Property</Label>
                  <Select value={newScreeningForm.propertyId} onValueChange={(value) => 
                    setNewScreeningForm(prev => ({ ...prev, propertyId: value }))
                  }>
                    <SelectTrigger>
                      <SelectValue placeholder="Select property" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PROP-123">123 Oak Street, Unit 2A</SelectItem>
                      <SelectItem value="PROP-124">456 Pine Avenue, Unit 1B</SelectItem>
                      <SelectItem value="PROP-125">789 Elm Street, Unit 3C</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="package">Screening Package</Label>
                  <Select value={newScreeningForm.packageId} onValueChange={(value) => 
                    setNewScreeningForm(prev => ({ ...prev, packageId: value }))
                  }>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {screeningPackages.map(package_ => (
                        <SelectItem key={package_.id} value={package_.id}>
                          {package_.name} - ${package_.price}
                          {package_.popular && ' (Popular)'}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="applicantName">Applicant Name</Label>
                  <Input
                    id="applicantName"
                    value={newScreeningForm.applicantName}
                    onChange={(e) => setNewScreeningForm(prev => ({ 
                      ...prev, applicantName: e.target.value 
                    }))}
                    placeholder="Full name"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="applicantEmail">Email Address</Label>
                  <Input
                    id="applicantEmail"
                    type="email"
                    value={newScreeningForm.applicantEmail}
                    onChange={(e) => setNewScreeningForm(prev => ({ 
                      ...prev, applicantEmail: e.target.value 
                    }))}
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="applicantPhone">Phone Number</Label>
                <Input
                  id="applicantPhone"
                  value={newScreeningForm.applicantPhone}
                  onChange={(e) => setNewScreeningForm(prev => ({ 
                    ...prev, applicantPhone: e.target.value 
                  }))}
                  placeholder="(555) 123-4567"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="customMessage">Custom Message (Optional)</Label>
                <Textarea
                  id="customMessage"
                  value={newScreeningForm.customMessage}
                  onChange={(e) => setNewScreeningForm(prev => ({ 
                    ...prev, customMessage: e.target.value 
                  }))}
                  placeholder="Add a personal message to the screening request email..."
                  rows={3}
                />
              </div>

              <Alert>
                <Shield className="h-4 w-4" />
                <AlertDescription>
                  The applicant will receive an email with a secure payment link. 
                  Once payment is complete, screening will begin automatically.
                </AlertDescription>
              </Alert>

              <Button onClick={handleSendScreeningRequest} className="w-full">
                <Mail className="h-4 w-4 mr-2" />
                Send Screening Request
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="packages" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {screeningPackages.map((package_) => (
              <Card key={package_.id} className={package_.popular ? 'ring-2 ring-primary' : ''}>
                {package_.popular && (
                  <div className="bg-primary text-primary-foreground text-center py-2 text-sm font-medium rounded-t-lg">
                    <Star className="h-4 w-4 inline mr-1" />
                    Most Popular
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle>{package_.name}</CardTitle>
                  <div className="text-3xl font-bold">${package_.price}</div>
                  <CardDescription>Revenue per screening</CardDescription>
                  <Badge variant="outline">{package_.turnaroundTime}</Badge>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {package_.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-success" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Revenue Model</CardTitle>
              <CardDescription>
                How tenant-paid screening generates revenue for your business
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="bg-primary/10 rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-medium mb-2">1. Tenant Pays</h4>
                  <p className="text-sm text-muted-foreground">
                    Prospective tenants pay screening fees directly through secure payment processing
                  </p>
                </div>

                <div className="text-center">
                  <div className="bg-success/10 rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    <FileCheck className="h-6 w-6 text-success" />
                  </div>
                  <h4 className="font-medium mb-2">2. We Process</h4>
                  <p className="text-sm text-muted-foreground">
                    Professional screening reports are generated using trusted data sources
                  </p>
                </div>

                <div className="text-center">
                  <div className="bg-warning/10 rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                    <DollarSign className="h-6 w-6 text-warning" />
                  </div>
                  <h4 className="font-medium mb-2">3. You Earn</h4>
                  <p className="text-sm text-muted-foreground">
                    100% of screening fees go directly to you - no revenue sharing
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Monthly Revenue Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>January 2024</span>
                    <span className="font-medium">$280.00</span>
                  </div>
                  <Progress value={70} />
                  
                  <div className="flex justify-between items-center">
                    <span>December 2023</span>
                    <span className="font-medium">$195.00</span>
                  </div>
                  <Progress value={49} />
                  
                  <div className="flex justify-between items-center">
                    <span>November 2023</span>
                    <span className="font-medium">$340.00</span>
                  </div>
                  <Progress value={85} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Package Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Standard ($35)</span>
                    <span className="font-medium">65% of sales</span>
                  </div>
                  <Progress value={65} />
                  
                  <div className="flex justify-between items-center">
                    <span>Comprehensive ($45)</span>
                    <span className="font-medium">25% of sales</span>
                  </div>
                  <Progress value={25} />
                  
                  <div className="flex justify-between items-center">
                    <span>Basic ($25)</span>
                    <span className="font-medium">10% of sales</span>
                  </div>
                  <Progress value={10} />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
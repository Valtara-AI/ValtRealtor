"use client";

import {
    AlertCircle,
    Banknote,
    Calendar,
    CheckCircle,
    CreditCard,
    DollarSign,
    Download,
    Eye,
    Filter,
    Plus,
    Search,
    TrendingUp
} from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { StatusBadge } from '../ui/status-badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface Payment {
  id: string;
  tenant: string;
  property: string;
  unit: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'paid' | 'overdue' | 'pending';
  method?: 'ach' | 'check' | 'cash' | 'card';
  transactionId?: string;
  lateFee?: number;
}

interface PaymentSummary {
  totalCollected: number;
  totalPending: number;
  totalOverdue: number;
  collectionRate: number;
}

const samplePayments: Payment[] = [
  {
    id: '1',
    tenant: 'John Smith',
    property: '123 Oak Street',
    unit: 'Unit A',
    amount: 1200,
    dueDate: '2024-01-01',
    paidDate: '2024-01-01',
    status: 'paid',
    method: 'ach',
    transactionId: 'ACH123456789',
  },
  {
    id: '2',
    tenant: 'Sarah Johnson',
    property: '789 Elm Street',
    unit: 'Unit 1A',
    amount: 950,
    dueDate: '2024-01-01',
    status: 'overdue',
    lateFee: 50,
  },
  {
    id: '3',
    tenant: 'Michael Chen',
    property: '456 Pine Avenue',
    unit: 'Unit 2B',
    amount: 1450,
    dueDate: '2024-01-01',
    paidDate: '2023-12-30',
    status: 'paid',
    method: 'ach',
    transactionId: 'ACH987654321',
  },
  {
    id: '4',
    tenant: 'Emily Rodriguez',  
    property: '321 Maple Drive',
    unit: 'Unit 3C',
    amount: 1100,
    dueDate: '2024-01-15',
    status: 'pending',
  },
  {
    id: '5',
    tenant: 'John Smith',
    property: '123 Oak Street',
    unit: 'Unit A',
    amount: 1200,
    dueDate: '2023-12-01',
    paidDate: '2023-12-02',
    status: 'paid',
    method: 'check',
  },
];

export function PaymentsPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [payments, setPayments] = useState<Payment[]>(samplePayments);
  const [searchTerm, setSearchTerm] = useState('');
  const [isRecordPaymentOpen, setIsRecordPaymentOpen] = useState(false);
  
  // Calculate summary statistics
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const currentMonthPayments = payments.filter(payment => {
    const paymentDate = new Date(payment.dueDate);
    return paymentDate.getMonth() === currentMonth && paymentDate.getFullYear() === currentYear;
  });

  const summary: PaymentSummary = {
    totalCollected: currentMonthPayments
      .filter(p => p.status === 'paid')
      .reduce((sum, p) => sum + p.amount, 0),
    totalPending: currentMonthPayments
      .filter(p => p.status === 'pending')
      .reduce((sum, p) => sum + p.amount, 0),
    totalOverdue: currentMonthPayments
      .filter(p => p.status === 'overdue')
      .reduce((sum, p) => sum + p.amount + (p.lateFee || 0), 0),
    collectionRate: Math.round(
      (currentMonthPayments.filter(p => p.status === 'paid').length / 
       currentMonthPayments.length) * 100
    ) || 0,
  };

  const filteredPayments = payments.filter(payment =>
    payment.tenant.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
    payment.unit.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleRecordPayment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    
    const paymentId = formData.get('paymentId') as string;
    const method = formData.get('method') as 'ach' | 'check' | 'cash' | 'card';
    const paidDate = formData.get('paidDate') as string;
    const transactionId = formData.get('transactionId') as string;

    setPayments(payments.map(payment => 
      payment.id === paymentId 
        ? { 
            ...payment, 
            status: 'paid' as const,
            paidDate,
            method,
            transactionId: transactionId || undefined
          }
        : payment
    ));
    setIsRecordPaymentOpen(false);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n.charAt(0)).join('').toUpperCase();
  };

  const getPaymentMethodIcon = (method?: string) => {
    switch (method) {
      case 'ach': return <Banknote className="w-4 h-4" />;
      case 'card': return <CreditCard className="w-4 h-4" />;
      case 'check': return <CheckCircle className="w-4 h-4" />;
      case 'cash': return <DollarSign className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Payments</h1>
          <p className="text-muted-foreground">Track rent payments and manage collections</p>
        </div>
        <Dialog open={isRecordPaymentOpen} onOpenChange={setIsRecordPaymentOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Record Payment
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Record Payment</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleRecordPayment} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="paymentId">Payment</Label>
                <Select name="paymentId" required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment to record" />
                  </SelectTrigger>
                  <SelectContent>
                    {payments.filter(p => p.status !== 'paid').map(payment => (
                      <SelectItem key={payment.id} value={payment.id}>
                        {payment.tenant} - {payment.property} - ${payment.amount}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="method">Payment Method</Label>
                  <Select name="method" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ach">ACH Transfer</SelectItem>
                      <SelectItem value="check">Check</SelectItem>
                      <SelectItem value="cash">Cash</SelectItem>
                      <SelectItem value="card">Credit/Debit Card</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paidDate">Payment Date</Label>
                  <Input id="paidDate" name="paidDate" type="date" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="transactionId">Transaction ID (Optional)</Label>
                <Input id="transactionId" name="transactionId" />
              </div>
              <div className="flex gap-3 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsRecordPaymentOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Record Payment</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="payments">Payment History</TabsTrigger>
          <TabsTrigger value="settings">ACH Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Collected This Month</p>
                    <p className="text-2xl font-semibold text-success">${summary.totalCollected.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-success" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Pending</p>
                    <p className="text-2xl font-semibold text-warning">${summary.totalPending.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-warning" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Overdue</p>
                    <p className="text-2xl font-semibold text-destructive">${summary.totalOverdue.toLocaleString()}</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center">
                    <AlertCircle className="w-6 h-6 text-destructive" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Collection Rate</p>
                    <p className="text-2xl font-semibold">{summary.collectionRate}%</p>
                  </div>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <CheckCircle className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Payments */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Payments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {payments.slice(0, 5).map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between p-4 rounded-lg hover:bg-accent transition-colors">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-10 h-10">
                        <AvatarFallback className="bg-primary/10">
                          {getInitials(payment.tenant)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{payment.tenant}</p>
                        <p className="text-sm text-muted-foreground">{payment.property} - {payment.unit}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="font-medium">${payment.amount.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">
                          Due: {new Date(payment.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {payment.method && getPaymentMethodIcon(payment.method)}
                        <StatusBadge status={payment.status} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payments" className="space-y-6">
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search payments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>

          {/* Payments Table */}
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tenant</TableHead>
                    <TableHead>Property</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Paid Date</TableHead>
                    <TableHead>Method</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarFallback className="bg-primary/10 text-xs">
                              {getInitials(payment.tenant)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{payment.tenant}</span>
                        </div>
                      </TableCell>
                      <TableCell>{payment.property} - {payment.unit}</TableCell>
                      <TableCell>
                        <div>
                          <span className="font-medium">${payment.amount.toLocaleString()}</span>
                          {payment.lateFee && (
                            <div className="text-xs text-destructive">
                              +${payment.lateFee} late fee
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>{new Date(payment.dueDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        {payment.paidDate ? new Date(payment.paidDate).toLocaleDateString() : '-'}
                      </TableCell>
                      <TableCell>
                        {payment.method && (
                          <div className="flex items-center gap-2">
                            {getPaymentMethodIcon(payment.method)}
                            <span className="capitalize text-sm">{payment.method}</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={payment.status} />
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button size="sm" variant="ghost">
                            <Eye className="w-4 h-4" />
                          </Button>
                          {payment.status !== 'paid' && (
                            <Button size="sm" variant="outline">
                              Record
                            </Button>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>ACH Payment Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Bank Account Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="bankName">Bank Name</Label>
                      <Input id="bankName" value="Chase Bank" disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="accountType">Account Type</Label>
                      <Input id="accountType" value="Business Checking" disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="routingNumber">Routing Number</Label>
                      <Input id="routingNumber" value="****5678" disabled />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="accountNumber">Account Number</Label>
                      <Input id="accountNumber" value="****1234" disabled />
                    </div>
                  </div>
                  <div className="mt-4">
                    <Button variant="outline">Update Bank Account</Button>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Payment Processing</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Automatic Rent Collection</p>
                        <p className="text-sm text-muted-foreground">Automatically collect rent on due dates</p>
                      </div>
                      <Button variant="outline">Enable</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Late Fee Automation</p>
                        <p className="text-sm text-muted-foreground">Automatically apply late fees after grace period</p>
                      </div>
                      <Button variant="outline">Configure</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Payment Reminders</p>
                        <p className="text-sm text-muted-foreground">Send automated payment reminders to tenants</p>
                      </div>
                      <Button variant="outline">Set Up</Button>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Transaction Fees</h4>
                  <div className="bg-accent p-4 rounded-lg">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>ACH Transfers:</span>
                        <span className="font-medium">$0.75 per transaction</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Credit/Debit Cards:</span>
                        <span className="font-medium">2.9% + $0.30 per transaction</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
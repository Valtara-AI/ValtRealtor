"use client";

import { format } from 'date-fns';
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  Download,
  Edit,
  Eye,
  FileText,
  Filter,
  MoreHorizontal,
  Plus,
  RefreshCw,
  Search,
  Send,
  Signature
} from 'lucide-react';

import { useState } from 'react';
import { toast } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Textarea } from '../ui/textarea';

interface Lease {
  id: string;
  propertyName: string;
  propertyAddress: string;
  tenantName: string;
  tenantEmail: string;
  tenantAvatar?: string;
  startDate: string;
  endDate: string;
  monthlyRent: number;
  securityDeposit: number;
  status: 'active' | 'pending' | 'expired' | 'draft' | 'renewal_pending';
  documentStatus: 'signed' | 'pending_signature' | 'draft' | 'expired';
  renewalDate?: string;
  leaseType: 'fixed' | 'month_to_month';
}

export function LeasesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [newLease, setNewLease] = useState({
    propertyId: '',
    tenantId: '',
    startDate: '',
    endDate: '',
    monthlyRent: '',
    securityDeposit: '',
    leaseType: 'fixed',
    terms: ''
  });

  // Sample lease data
  const leases: Lease[] = [
    {
      id: '1',
      propertyName: 'Sunset Apartments Unit 4A',
      propertyAddress: '123 Main St, New York, NY',
      tenantName: 'Sarah Johnson',
      tenantEmail: 'sarah.johnson@email.com',
      tenantAvatar: '',
      startDate: '2024-01-01',
      endDate: '2024-12-31',
      monthlyRent: 2500,
      securityDeposit: 5000,
      status: 'active',
      documentStatus: 'signed',
      renewalDate: '2024-11-01',
      leaseType: 'fixed'
    },
    {
      id: '2',
      propertyName: 'Downtown Loft 2B',
      propertyAddress: '456 Oak Ave, New York, NY',
      tenantName: 'Michael Chen',
      tenantEmail: 'michael.chen@email.com',
      startDate: '2024-03-01',
      endDate: '2025-02-28',
      monthlyRent: 3200,
      securityDeposit: 6400,
      status: 'active',
      documentStatus: 'signed',
      leaseType: 'fixed'
    },
    {
      id: '3',
      propertyName: 'Garden View Studio',
      propertyAddress: '789 Pine St, New York, NY',
      tenantName: 'Emily Rodriguez',
      tenantEmail: 'emily.rodriguez@email.com',
      startDate: '2024-06-01',
      endDate: '2024-11-30',
      monthlyRent: 1800,
      securityDeposit: 3600,
      status: 'renewal_pending',
      documentStatus: 'pending_signature',
      renewalDate: '2024-11-15',
      leaseType: 'fixed'
    },
    {
      id: '4',
      propertyName: 'Riverside Apartment 1C',
      propertyAddress: '321 River Rd, New York, NY',
      tenantName: 'David Kim',
      tenantEmail: 'david.kim@email.com',
      startDate: '2024-07-01',
      endDate: '',
      monthlyRent: 2200,
      securityDeposit: 4400,
      status: 'active',
      documentStatus: 'signed',
      leaseType: 'month_to_month'
    },
    {
      id: '5',
      propertyName: 'Metro Plaza Unit 12',
      propertyAddress: '654 Broadway, New York, NY',
      tenantName: 'Lisa Thompson',
      tenantEmail: 'lisa.thompson@email.com',
      startDate: '2024-12-01',
      endDate: '2025-11-30',
      monthlyRent: 2800,
      securityDeposit: 5600,
      status: 'pending',
      documentStatus: 'draft',
      leaseType: 'fixed'
    }
  ];

  const filteredLeases = leases.filter(lease => {
    const matchesSearch = lease.tenantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lease.propertyName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || lease.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-success text-success-foreground">Active</Badge>;
      case 'pending':
        return <Badge className="bg-warning text-warning-foreground">Pending</Badge>;
      case 'expired':
        return <Badge className="bg-destructive text-destructive-foreground">Expired</Badge>;
      case 'renewal_pending':
        return <Badge className="bg-warning text-warning-foreground">Renewal Pending</Badge>;
      case 'draft':
        return <Badge variant="outline">Draft</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getDocumentStatusBadge = (status: string) => {
    switch (status) {
      case 'signed':
        return <Badge className="bg-success text-success-foreground"><CheckCircle className="w-3 h-3 mr-1" />Signed</Badge>;
      case 'pending_signature':
        return <Badge className="bg-warning text-warning-foreground"><Clock className="w-3 h-3 mr-1" />Pending Signature</Badge>;
      case 'draft':
        return <Badge variant="outline"><Edit className="w-3 h-3 mr-1" />Draft</Badge>;
      case 'expired':
        return <Badge className="bg-destructive text-destructive-foreground"><AlertTriangle className="w-3 h-3 mr-1" />Expired</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleCreateLease = () => {
    console.log('Creating lease:', newLease);
    toast.success('Lease created successfully');
    setIsCreateDialogOpen(false);
    setNewLease({
      propertyId: '',
      tenantId: '',
      startDate: '',
      endDate: '',
      monthlyRent: '',
      securityDeposit: '',
      leaseType: 'fixed',
      terms: ''
    });
  };

  const handleSendForSignature = (leaseId: string) => {
    toast.success('Lease sent for e-signature');
  };

  const handleRenewalReminder = (leaseId: string) => {
    toast.success('Renewal reminder sent to tenant');
  };

  // Summary statistics
  const stats = {
    total: leases.length,
    active: leases.filter(l => l.status === 'active').length,
    pending: leases.filter(l => l.status === 'pending').length,
    renewals: leases.filter(l => l.status === 'renewal_pending').length,
    totalRevenue: leases.filter(l => l.status === 'active').reduce((sum, lease) => sum + lease.monthlyRent, 0)
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Lease Management</h1>
          <p className="text-muted-foreground">
            Manage your property leases, renewals, and e-signature documents
          </p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-success hover:bg-success/90">
              <Plus className="w-4 h-4 mr-2" />
              Create Lease
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Lease</DialogTitle>
              <DialogDescription>
                Create a new lease agreement for your property
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="property">Property</Label>
                  <Select value={newLease.propertyId} onValueChange={(value) => setNewLease(prev => ({ ...prev, propertyId: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select property" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Sunset Apartments Unit 4A</SelectItem>
                      <SelectItem value="2">Downtown Loft 2B</SelectItem>
                      <SelectItem value="3">Garden View Studio</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tenant">Tenant</Label>
                  <Select value={newLease.tenantId} onValueChange={(value) => setNewLease(prev => ({ ...prev, tenantId: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select tenant" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">Sarah Johnson</SelectItem>
                      <SelectItem value="2">Michael Chen</SelectItem>
                      <SelectItem value="3">Emily Rodriguez</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={newLease.startDate}
                    onChange={(e) => setNewLease(prev => ({ ...prev, startDate: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={newLease.endDate}
                    onChange={(e) => setNewLease(prev => ({ ...prev, endDate: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="monthlyRent">Monthly Rent</Label>
                  <Input
                    id="monthlyRent"
                    type="number"
                    placeholder="2500"
                    value={newLease.monthlyRent}
                    onChange={(e) => setNewLease(prev => ({ ...prev, monthlyRent: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="securityDeposit">Security Deposit</Label>
                  <Input
                    id="securityDeposit"
                    type="number"
                    placeholder="5000"
                    value={newLease.securityDeposit}
                    onChange={(e) => setNewLease(prev => ({ ...prev, securityDeposit: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="leaseType">Lease Type</Label>
                <Select value={newLease.leaseType} onValueChange={(value) => setNewLease(prev => ({ ...prev, leaseType: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fixed">Fixed Term</SelectItem>
                    <SelectItem value="month_to_month">Month-to-Month</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="terms">Additional Terms</Label>
                <Textarea
                  id="terms"
                  placeholder="Enter any additional lease terms or conditions..."
                  value={newLease.terms}
                  onChange={(e) => setNewLease(prev => ({ ...prev, terms: e.target.value }))}
                  rows={3}
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateLease} className="bg-success hover:bg-success/90">
                  Create Lease
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Leases</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Leases</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{stats.active}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Clock className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{stats.pending}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Renewals Due</CardTitle>
            <RefreshCw className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{stats.renewals}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalRevenue.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search leases..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 w-80"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="renewal_pending">Renewal Pending</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Property</TableHead>
                <TableHead>Tenant</TableHead>
                <TableHead>Lease Term</TableHead>
                <TableHead>Monthly Rent</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Document Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeases.map((lease) => (
                <TableRow key={lease.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{lease.propertyName}</div>
                      <div className="text-sm text-muted-foreground">{lease.propertyAddress}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={lease.tenantAvatar} />
                        <AvatarFallback>{lease.tenantName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{lease.tenantName}</div>
                        <div className="text-sm text-muted-foreground">{lease.tenantEmail}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">
                        {format(new Date(lease.startDate), 'MMM dd, yyyy')} - 
                        {lease.endDate ? format(new Date(lease.endDate), 'MMM dd, yyyy') : 'Month-to-Month'}
                      </div>
                      <div className="text-sm text-muted-foreground capitalize">
                        {lease.leaseType.replace('_', ' ')}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">${lease.monthlyRent.toLocaleString()}</div>
                    <div className="text-sm text-muted-foreground">
                      ${lease.securityDeposit.toLocaleString()} deposit
                    </div>
                  </TableCell>
                  <TableCell>{getStatusBadge(lease.status)}</TableCell>
                  <TableCell>{getDocumentStatusBadge(lease.documentStatus)}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit Lease
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleSendForSignature(lease.id)}>
                          <Signature className="mr-2 h-4 w-4" />
                          Send for Signature
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="mr-2 h-4 w-4" />
                          Download PDF
                        </DropdownMenuItem>
                        {lease.status === 'renewal_pending' && (
                          <DropdownMenuItem onClick={() => handleRenewalReminder(lease.id)}>
                            <Send className="mr-2 h-4 w-4" />
                            Send Renewal Reminder
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
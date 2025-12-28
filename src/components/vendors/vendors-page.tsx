"use client";

import {
    CheckCircle,
    Clock,
    Droplets,
    Eye,
    FileText,
    Filter,
    Hammer,
    Mail,
    MapPin,
    MessageSquare,
    MoreHorizontal,
    Phone,
    Plus,
    Search,
    Star,
    TrendingUp,
    Users,
    Wind,
    Wrench,
    XCircle,
    Zap
} from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Textarea } from '../ui/textarea';

interface Vendor {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  category: string;
  specialties: string[];
  rating: number;
  reviewCount: number;
  location: string;
  availability: 'available' | 'busy' | 'unavailable';
  hourlyRate: number;
  responseTime: string;
  verified: boolean;
  joinDate: string;
  completedJobs: number;
}

interface Quote {
  id: string;
  vendorId: string;
  vendorName: string;
  jobTitle: string;
  jobDescription: string;
  amount: number;
  timeline: string;
  status: 'pending' | 'accepted' | 'rejected' | 'in_progress' | 'completed';
  dateSubmitted: string;
  dateCompleted?: string;
  notes?: string;
  materials: { item: string; cost: number }[];
  labor: number;
}

export function VendorsPage() {
  const [activeTab, setActiveTab] = useState('directory');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [isInviteDialogOpen, setIsInviteDialogOpen] = useState(false);
  const [isRequestQuoteDialogOpen, setIsRequestQuoteDialogOpen] = useState(false);
  const [newVendor, setNewVendor] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    category: '',
    specialties: ''
  });
  const [quoteRequest, setQuoteRequest] = useState({
    vendorId: '',
    title: '',
    description: '',
    priority: 'medium',
    timeline: ''
  });

  // Sample vendors data
  const vendors: Vendor[] = [
    {
      id: '1',
      name: 'John Martinez',
      company: 'ABC Plumbing Services',
      email: 'john@abcplumbing.com',
      phone: '(555) 123-4567',
      category: 'plumbing',
      specialties: ['Leak repair', 'Pipe installation', 'Drain cleaning'],
      rating: 4.8,
      reviewCount: 127,
      location: 'Manhattan, NY',
      availability: 'available',
      hourlyRate: 85,
      responseTime: '< 2 hours',
      verified: true,
      joinDate: '2023-03-15',
      completedJobs: 89
    },
    {
      id: '2',
      name: 'Sarah Chen',
      company: 'ElectriCare Solutions',
      email: 'sarah@electricare.com',
      phone: '(555) 234-5678',
      category: 'electrical',
      specialties: ['Wiring', 'Lighting installation', 'Panel upgrades'],
      rating: 4.9,
      reviewCount: 93,
      location: 'Brooklyn, NY',
      availability: 'available',
      hourlyRate: 95,
      responseTime: '< 1 hour',
      verified: true,
      joinDate: '2023-01-20',
      completedJobs: 67
    },
    {
      id: '3',
      name: 'Mike Thompson',
      company: 'Cool Air HVAC',
      email: 'mike@coolairhvac.com',
      phone: '(555) 345-6789',
      category: 'hvac',
      specialties: ['AC repair', 'Heating systems', 'Duct cleaning'],
      rating: 4.7,
      reviewCount: 156,
      location: 'Queens, NY',
      availability: 'busy',
      hourlyRate: 110,
      responseTime: '< 4 hours',
      verified: true,
      joinDate: '2022-11-10',
      completedJobs: 134
    },
    {
      id: '4',
      name: 'Lisa Rodriguez',
      company: 'Handywoman Pro',
      email: 'lisa@handywomanpro.com',
      phone: '(555) 456-7890',
      category: 'general',
      specialties: ['Carpentry', 'Painting', 'Appliance repair'],
      rating: 4.6,
      reviewCount: 78,
      location: 'Manhattan, NY',
      availability: 'available',
      hourlyRate: 75,
      responseTime: '< 3 hours',
      verified: true,
      joinDate: '2023-05-08',
      completedJobs: 56
    }
  ];

  // Sample quotes data
  const quotes: Quote[] = [
    {
      id: '1',
      vendorId: '1',
      vendorName: 'John Martinez (ABC Plumbing)',
      jobTitle: 'Kitchen Faucet Replacement',
      jobDescription: 'Replace leaky kitchen faucet with new fixture',
      amount: 285,
      timeline: '2-3 hours',
      status: 'pending',
      dateSubmitted: '2024-01-22',
      materials: [
        { item: 'Kitchen faucet', cost: 150 },
        { item: 'Plumbing supplies', cost: 35 }
      ],
      labor: 100,
      notes: 'Can start work tomorrow morning. Price includes disposal of old faucet.'
    },
    {
      id: '2',
      vendorId: '2',
      vendorName: 'Sarah Chen (ElectriCare)',
      jobTitle: 'Light Fixture Installation',
      jobDescription: 'Install new ceiling light fixture in living room',
      amount: 225,
      timeline: '1-2 hours',
      status: 'accepted',
      dateSubmitted: '2024-01-20',
      materials: [
        { item: 'Light fixture', cost: 120 },
        { item: 'Electrical supplies', cost: 25 }
      ],
      labor: 80,
      notes: 'Fixture provided by tenant. Work scheduled for Friday.'
    },
    {
      id: '3',
      vendorId: '3',
      vendorName: 'Mike Thompson (Cool Air HVAC)',
      jobTitle: 'AC Unit Repair',
      jobDescription: 'Repair AC unit not cooling properly',
      amount: 450,
      timeline: '3-4 hours',
      status: 'completed',
      dateSubmitted: '2024-01-15',
      dateCompleted: '2024-01-16',
      materials: [
        { item: 'Refrigerant', cost: 80 },
        { item: 'Capacitor', cost: 45 }
      ],
      labor: 325,
      notes: 'Replaced faulty capacitor and recharged refrigerant. System tested and working properly.'
    }
  ];

  const filteredVendors = vendors.filter(vendor => {
    const matchesSearch = vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vendor.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = categoryFilter === 'all' || vendor.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getAvailabilityBadge = (availability: string) => {
    switch (availability) {
      case 'available':
        return <Badge className="bg-success text-success-foreground">Available</Badge>;
      case 'busy':
        return <Badge className="bg-warning text-warning-foreground">Busy</Badge>;
      case 'unavailable':
        return <Badge className="bg-destructive text-destructive-foreground">Unavailable</Badge>;
      default:
        return <Badge variant="outline">{availability}</Badge>;
    }
  };

  const getQuoteStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-warning text-warning-foreground"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      case 'accepted':
        return <Badge className="bg-success text-success-foreground"><CheckCircle className="w-3 h-3 mr-1" />Accepted</Badge>;
      case 'rejected':
        return <Badge className="bg-destructive text-destructive-foreground"><XCircle className="w-3 h-3 mr-1" />Rejected</Badge>;
      case 'in_progress':
        return <Badge className="bg-primary text-primary-foreground"><Wrench className="w-3 h-3 mr-1" />In Progress</Badge>;
      case 'completed':
        return <Badge className="bg-success text-success-foreground"><CheckCircle className="w-3 h-3 mr-1" />Completed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'plumbing':
        return <Droplets className="h-4 w-4" />;
      case 'electrical':
        return <Zap className="h-4 w-4" />;
      case 'hvac':
        return <Wind className="h-4 w-4" />;
      case 'general':
        return <Hammer className="h-4 w-4" />;
      default:
        return <Wrench className="h-4 w-4" />;
    }
  };

  const handleInviteVendor = () => {
    console.log('Inviting vendor:', newVendor);
    toast.success('Vendor invitation sent successfully');
    setIsInviteDialogOpen(false);
    setNewVendor({
      name: '',
      company: '',
      email: '',
      phone: '',
      category: '',
      specialties: ''
    });
  };

  const handleRequestQuote = () => {
    console.log('Requesting quote:', quoteRequest);
    toast.success('Quote request sent to vendor');
    setIsRequestQuoteDialogOpen(false);
    setQuoteRequest({
      vendorId: '',
      title: '',
      description: '',
      priority: 'medium',
      timeline: ''
    });
  };

  const handleAcceptQuote = (quoteId: string) => {
    toast.success('Quote accepted - work order created');
  };

  const handleRejectQuote = (quoteId: string) => {
    toast.success('Quote rejected');
  };

  // Statistics
  const stats = {
    totalVendors: vendors.length,
    availableVendors: vendors.filter(v => v.availability === 'available').length,
    averageRating: (vendors.reduce((sum, v) => sum + v.rating, 0) / vendors.length).toFixed(1),
    totalQuotes: quotes.length,
    pendingQuotes: quotes.filter(q => q.status === 'pending').length,
    completedJobs: vendors.reduce((sum, v) => sum + v.completedJobs, 0)
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Vendor Marketplace</h1>
          <p className="text-muted-foreground">
            Manage your vendor network and request quotes for maintenance work
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Dialog open={isRequestQuoteDialogOpen} onOpenChange={setIsRequestQuoteDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90">
                <MessageSquare className="w-4 h-4 mr-2" />
                Request Quote
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Request Quote</DialogTitle>
                <DialogDescription>
                  Request a quote from vendors for your maintenance work
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="vendor">Select Vendor</Label>
                  <Select value={quoteRequest.vendorId} onValueChange={(value) => setQuoteRequest(prev => ({ ...prev, vendorId: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a vendor" />
                    </SelectTrigger>
                    <SelectContent>
                      {vendors.filter(v => v.availability === 'available').map(vendor => (
                        <SelectItem key={vendor.id} value={vendor.id}>
                          {vendor.name} ({vendor.company}) - {vendor.category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="title">Job Title</Label>
                  <Input
                    id="title"
                    placeholder="Kitchen faucet replacement"
                    value={quoteRequest.title}
                    onChange={(e) => setQuoteRequest(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="priority">Priority</Label>
                    <Select value={quoteRequest.priority} onValueChange={(value) => setQuoteRequest(prev => ({ ...prev, priority: value }))}>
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
                  <div className="space-y-2">
                    <Label htmlFor="timeline">Preferred Timeline</Label>
                    <Select value={quoteRequest.timeline} onValueChange={(value) => setQuoteRequest(prev => ({ ...prev, timeline: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select timeline" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="asap">ASAP</SelectItem>
                        <SelectItem value="this_week">This Week</SelectItem>
                        <SelectItem value="next_week">Next Week</SelectItem>
                        <SelectItem value="flexible">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Job Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the work needed in detail..."
                    value={quoteRequest.description}
                    onChange={(e) => setQuoteRequest(prev => ({ ...prev, description: e.target.value }))}
                    rows={4}
                  />
                </div>

                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsRequestQuoteDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleRequestQuote} className="bg-primary hover:bg-primary/90">
                    Send Quote Request
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog open={isInviteDialogOpen} onOpenChange={setIsInviteDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Invite Vendor
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Invite New Vendor</DialogTitle>
                <DialogDescription>
                  Invite a trusted vendor to join your marketplace
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="John Smith"
                      value={newVendor.name}
                      onChange={(e) => setNewVendor(prev => ({ ...prev, name: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input
                      id="company"
                      placeholder="ABC Services"
                      value={newVendor.company}
                      onChange={(e) => setNewVendor(prev => ({ ...prev, company: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@abcservices.com"
                      value={newVendor.email}
                      onChange={(e) => setNewVendor(prev => ({ ...prev, email: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      placeholder="(555) 123-4567"
                      value={newVendor.phone}
                      onChange={(e) => setNewVendor(prev => ({ ...prev, phone: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select value={newVendor.category} onValueChange={(value) => setNewVendor(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="plumbing">Plumbing</SelectItem>
                      <SelectItem value="electrical">Electrical</SelectItem>
                      <SelectItem value="hvac">HVAC</SelectItem>
                      <SelectItem value="general">General Maintenance</SelectItem>
                      <SelectItem value="cleaning">Cleaning</SelectItem>
                      <SelectItem value="landscaping">Landscaping</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="specialties">Specialties (comma-separated)</Label>
                  <Input
                    id="specialties"
                    placeholder="Leak repair, Pipe installation, Drain cleaning"
                    value={newVendor.specialties}
                    onChange={(e) => setNewVendor(prev => ({ ...prev, specialties: e.target.value }))}
                  />
                </div>

                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsInviteDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleInviteVendor}>
                    Send Invitation
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Vendors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalVendors}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Now</CardTitle>
            <CheckCircle className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{stats.availableVendors}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Rating</CardTitle>
            <Star className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.averageRating}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Quotes</CardTitle>
            <FileText className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.totalQuotes}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{stats.pendingQuotes}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Jobs Completed</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.completedJobs}</div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="directory">Vendor Directory</TabsTrigger>
          <TabsTrigger value="quotes">Quotes & Requests</TabsTrigger>
        </TabsList>

        <TabsContent value="directory" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search vendors..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-8 w-80"
                    />
                  </div>
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger className="w-40">
                      <Filter className="h-4 w-4 mr-2" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="plumbing">Plumbing</SelectItem>
                      <SelectItem value="electrical">Electrical</SelectItem>
                      <SelectItem value="hvac">HVAC</SelectItem>
                      <SelectItem value="general">General</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Category & Specialties</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Rate & Availability</TableHead>
                    <TableHead>Performance</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredVendors.map((vendor) => (
                    <TableRow key={vendor.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src="" />
                            <AvatarFallback>{vendor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="font-medium flex items-center">
                              {vendor.name}
                              {vendor.verified && <CheckCircle className="h-4 w-4 ml-1 text-success" />}
                            </div>
                            <div className="text-sm text-muted-foreground">{vendor.company}</div>
                            <div className="text-sm text-muted-foreground flex items-center">
                              <MapPin className="w-3 h-3 mr-1" />
                              {vendor.location}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="flex items-center">
                            {getCategoryIcon(vendor.category)}
                            <span className="ml-2 capitalize font-medium">{vendor.category}</span>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {vendor.specialties.slice(0, 2).join(', ')}
                            {vendor.specialties.length > 2 && ` +${vendor.specialties.length - 2} more`}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-warning fill-warning" />
                          <span className="font-medium">{vendor.rating}</span>
                          <span className="text-sm text-muted-foreground">({vendor.reviewCount})</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="font-medium">${vendor.hourlyRate}/hr</div>
                          <div className="text-sm text-muted-foreground">Response: {vendor.responseTime}</div>
                          {getAvailabilityBadge(vendor.availability)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-sm">{vendor.completedJobs} jobs completed</div>
                          <div className="text-sm text-muted-foreground">
                            Joined {new Date(vendor.joinDate).toLocaleDateString()}
                          </div>
                        </div>
                      </TableCell>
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
                              View Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <MessageSquare className="mr-2 h-4 w-4" />
                              Request Quote
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Phone className="mr-2 h-4 w-4" />
                              Call Vendor
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Mail className="mr-2 h-4 w-4" />
                              Send Email
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quotes" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Quotes & Requests</CardTitle>
              <CardDescription>
                Review quotes from vendors and manage your requests
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {quotes.map((quote) => (
                  <div key={quote.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="font-medium">{quote.jobTitle}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{quote.jobDescription}</p>
                        <p className="text-sm text-muted-foreground">From: {quote.vendorName}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">${quote.amount}</div>
                        <div className="text-sm text-muted-foreground">{quote.timeline}</div>
                        {getQuoteStatusBadge(quote.status)}
                      </div>
                    </div>

                    {quote.materials.length > 0 && (
                      <div className="mb-4 p-3 bg-muted rounded-lg">
                        <h5 className="font-medium mb-2">Cost Breakdown:</h5>
                        <div className="space-y-1 text-sm">
                          {quote.materials.map((material, index) => (
                            <div key={index} className="flex justify-between">
                              <span>{material.item}</span>
                              <span>${material.cost}</span>
                            </div>
                          ))}
                          <div className="flex justify-between">
                            <span>Labor</span>
                            <span>${quote.labor}</span>
                          </div>
                          <div className="flex justify-between font-medium border-t pt-1">
                            <span>Total</span>
                            <span>${quote.amount}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {quote.notes && (
                      <div className="mb-4 p-3 bg-muted rounded-lg">
                        <h5 className="font-medium mb-1">Vendor Notes:</h5>
                        <p className="text-sm">{quote.notes}</p>
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        Submitted {new Date(quote.dateSubmitted).toLocaleDateString()}
                        {quote.dateCompleted && ` • Completed ${new Date(quote.dateCompleted).toLocaleDateString()}`}
                      </div>
                      {quote.status === 'pending' && (
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" onClick={() => handleRejectQuote(quote.id)}>
                            <XCircle className="h-4 w-4 mr-1" />
                            Reject
                          </Button>
                          <Button size="sm" onClick={() => handleAcceptQuote(quote.id)} className="bg-success hover:bg-success/90">
                            <CheckCircle className="h-4 w-4 mr-1" />
                            Accept Quote
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
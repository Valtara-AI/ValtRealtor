"use client";

import {
    AlertCircle,
    Bath,
    Bed,
    CheckCircle,
    Clock,
    DollarSign,
    Edit,
    ExternalLink,
    Eye,
    FileText,
    Filter,
    Globe,
    Home,
    MapPin,
    MoreHorizontal,
    Plus,
    Search,
    Share2,
    Square,
    XCircle
} from 'lucide-react';

import { useState } from 'react';
import { toast } from 'sonner';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Textarea } from '../ui/textarea';

interface Listing {
  id: string;
  propertyId: string;
  title: string;
  address: string;
  rent: number;
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  description: string;
  amenities: string[];
  images: string[];
  status: 'active' | 'inactive' | 'draft' | 'rented';
  dateCreated: string;
  views: number;
  applications: number;
  availableDate: string;
}

interface Application {
  id: string;
  listingId: string;
  listingTitle: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhone: string;
  applicationDate: string;
  status: 'pending' | 'under_review' | 'approved' | 'rejected' | 'withdrawn';
  monthlyIncome: number;
  creditScore?: number;
  employmentStatus: string;
  moveInDate: string;
  notes?: string;
}

export function ListingsPage() {
  const [activeTab, setActiveTab] = useState('listings');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newListing, setNewListing] = useState({
    propertyId: '',
    title: '',
    rent: '',
    bedrooms: '',
    bathrooms: '',
    squareFeet: '',
    description: '',
    amenities: '',
    availableDate: ''
  });

  // Sample listings data
  const listings: Listing[] = [
    {
      id: '1',
      propertyId: '1',
      title: 'Modern 2BR Apartment with City Views',
      address: '123 Main St, Unit 4A, New York, NY',
      rent: 2500,
      bedrooms: 2,
      bathrooms: 1,
      squareFeet: 950,
      description: 'Beautiful modern apartment with stunning city views, updated kitchen, and in-unit laundry.',
      amenities: ['In-unit laundry', 'Dishwasher', 'Air conditioning', 'Pet friendly', 'Gym access'],
      images: ['/api/placeholder/400/300'],
      status: 'active',
      dateCreated: '2024-01-15',
      views: 245,
      applications: 8,
      availableDate: '2024-02-01'
    },
    {
      id: '2',
      propertyId: '2',
      title: 'Luxury Downtown Loft',
      address: '456 Oak Ave, Unit 2B, New York, NY',
      rent: 3200,
      bedrooms: 2,
      bathrooms: 2,
      squareFeet: 1200,
      description: 'Spacious loft in prime downtown location with exposed brick walls and floor-to-ceiling windows.',
      amenities: ['Exposed brick', 'High ceilings', 'Hardwood floors', 'Rooftop access', 'Doorman'],
      images: ['/api/placeholder/400/300'],
      status: 'active',
      dateCreated: '2024-01-20',
      views: 412,
      applications: 15,
      availableDate: '2024-03-01'
    },
    {
      id: '3',
      propertyId: '3',
      title: 'Cozy Studio Near Transit',
      address: '789 Pine St, Studio 1, New York, NY',
      rent: 1800,
      bedrooms: 0,
      bathrooms: 1,
      squareFeet: 500,
      description: 'Perfect studio apartment for young professionals, steps from subway station.',
      amenities: ['Near transit', 'Updated kitchen', 'Secure building', 'Storage space'],
      images: ['/api/placeholder/400/300'],
      status: 'rented',
      dateCreated: '2024-01-10',
      views: 189,
      applications: 12,
      availableDate: '2024-01-15'
    }
  ];

  // Sample applications data
  const applications: Application[] = [
    {
      id: '1',
      listingId: '1',
      listingTitle: 'Modern 2BR Apartment with City Views',
      applicantName: 'Jennifer Wilson',
      applicantEmail: 'jennifer.wilson@email.com',
      applicantPhone: '(555) 123-4567',
      applicationDate: '2024-01-22',
      status: 'under_review',
      monthlyIncome: 8500,
      creditScore: 750,
      employmentStatus: 'Full-time',
      moveInDate: '2024-02-01',
      notes: 'Excellent references from previous landlord'
    },
    {
      id: '2',
      listingId: '1',
      listingTitle: 'Modern 2BR Apartment with City Views',
      applicantName: 'Robert Chang',
      applicantEmail: 'robert.chang@email.com',
      applicantPhone: '(555) 234-5678',
      applicationDate: '2024-01-23',
      status: 'pending',
      monthlyIncome: 7200,
      creditScore: 720,
      employmentStatus: 'Full-time',
      moveInDate: '2024-02-01'
    },
    {
      id: '3',
      listingId: '2',
      listingTitle: 'Luxury Downtown Loft',
      applicantName: 'Amanda Torres',
      applicantEmail: 'amanda.torres@email.com',
      applicantPhone: '(555) 345-6789',
      applicationDate: '2024-01-24',
      status: 'approved',
      monthlyIncome: 12000,
      creditScore: 780,
      employmentStatus: 'Full-time',
      moveInDate: '2024-03-01',
      notes: 'Pre-approved for lease signing'
    }
  ];

  const filteredListings = listings.filter(listing => {
    const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || listing.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.listingTitle.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="bg-success text-success-foreground">Active</Badge>;
      case 'inactive':
        return <Badge variant="outline">Inactive</Badge>;
      case 'draft':
        return <Badge className="bg-warning text-warning-foreground">Draft</Badge>;
      case 'rented':
        return <Badge className="bg-primary text-primary-foreground">Rented</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getApplicationStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-warning text-warning-foreground"><Clock className="w-3 h-3 mr-1" />Pending</Badge>;
      case 'under_review':
        return <Badge className="bg-primary text-primary-foreground"><Eye className="w-3 h-3 mr-1" />Under Review</Badge>;
      case 'approved':
        return <Badge className="bg-success text-success-foreground"><CheckCircle className="w-3 h-3 mr-1" />Approved</Badge>;
      case 'rejected':
        return <Badge className="bg-destructive text-destructive-foreground"><XCircle className="w-3 h-3 mr-1" />Rejected</Badge>;
      case 'withdrawn':
        return <Badge variant="outline"><AlertCircle className="w-3 h-3 mr-1" />Withdrawn</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const handleCreateListing = () => {
    console.log('Creating listing:', newListing);
    toast.success('Listing created successfully');
    setIsCreateDialogOpen(false);
    setNewListing({
      propertyId: '',
      title: '',
      rent: '',
      bedrooms: '',
      bathrooms: '',
      squareFeet: '',
      description: '',
      amenities: '',
      availableDate: ''
    });
  };

  const handlePublishListing = (listingId: string) => {
    toast.success('Listing published to rental platforms');
  };

  const handleViewApplication = (applicationId: string) => {
    toast.info('Opening application details');
  };

  // Statistics
  const stats = {
    totalListings: listings.length,
    activeListings: listings.filter(l => l.status === 'active').length,
    totalApplications: applications.length,
    pendingApplications: applications.filter(a => a.status === 'pending').length,
    totalViews: listings.reduce((sum, listing) => sum + listing.views, 0),
    averageRent: Math.round(listings.reduce((sum, listing) => sum + listing.rent, 0) / listings.length)
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Listings & Applications</h1>
          <p className="text-muted-foreground">
            Manage property listings and review tenant applications
          </p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-success hover:bg-success/90">
              <Plus className="w-4 h-4 mr-2" />
              Create Listing
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Listing</DialogTitle>
              <DialogDescription>
                Create a new property listing to attract potential tenants
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="property">Property</Label>
                <Select value={newListing.propertyId} onValueChange={(value) => setNewListing(prev => ({ ...prev, propertyId: value }))}>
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
                <Label htmlFor="title">Listing Title</Label>
                <Input
                  id="title"
                  placeholder="Modern 2BR Apartment with City Views"
                  value={newListing.title}
                  onChange={(e) => setNewListing(prev => ({ ...prev, title: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="rent">Monthly Rent</Label>
                  <Input
                    id="rent"
                    type="number"
                    placeholder="2500"
                    value={newListing.rent}
                    onChange={(e) => setNewListing(prev => ({ ...prev, rent: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="availableDate">Available Date</Label>
                  <Input
                    id="availableDate"
                    type="date"
                    value={newListing.availableDate}
                    onChange={(e) => setNewListing(prev => ({ ...prev, availableDate: e.target.value }))}
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="bedrooms">Bedrooms</Label>
                  <Input
                    id="bedrooms"
                    type="number"
                    placeholder="2"
                    value={newListing.bedrooms}
                    onChange={(e) => setNewListing(prev => ({ ...prev, bedrooms: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bathrooms">Bathrooms</Label>
                  <Input
                    id="bathrooms"
                    type="number"
                    step="0.5"
                    placeholder="1.5"
                    value={newListing.bathrooms}
                    onChange={(e) => setNewListing(prev => ({ ...prev, bathrooms: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="squareFeet">Square Feet</Label>
                  <Input
                    id="squareFeet"
                    type="number"
                    placeholder="950"
                    value={newListing.squareFeet}
                    onChange={(e) => setNewListing(prev => ({ ...prev, squareFeet: e.target.value }))}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Beautiful modern apartment with stunning city views..."
                  value={newListing.description}
                  onChange={(e) => setNewListing(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="amenities">Amenities (comma-separated)</Label>
                <Input
                  id="amenities"
                  placeholder="In-unit laundry, Dishwasher, Air conditioning, Pet friendly"
                  value={newListing.amenities}
                  onChange={(e) => setNewListing(prev => ({ ...prev, amenities: e.target.value }))}
                />
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Save Draft
                </Button>
                <Button onClick={handleCreateListing} className="bg-success hover:bg-success/90">
                  Create & Publish
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Listings</CardTitle>
            <Home className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalListings}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Listings</CardTitle>
            <Globe className="h-4 w-4 text-success" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">{stats.activeListings}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Applications</CardTitle>
            <FileText className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.totalApplications}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Review</CardTitle>
            <Clock className="h-4 w-4 text-warning" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">{stats.pendingApplications}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Views</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalViews}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Rent</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.averageRent.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="listings">Property Listings</TabsTrigger>
          <TabsTrigger value="applications">Applications</TabsTrigger>
        </TabsList>

        <TabsContent value="listings" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
                <div className="flex items-center space-x-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search listings..."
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
                      <SelectItem value="inactive">Inactive</SelectItem>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="rented">Rented</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Property</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>Rent</TableHead>
                    <TableHead>Performance</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredListings.map((listing) => (
                    <TableRow key={listing.id}>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <ImageWithFallback
                            src={listing.images[0]}
                            alt={listing.title}
                            className="w-16 h-12 object-cover rounded"
                          />
                          <div>
                            <div className="font-medium">{listing.title}</div>
                            <div className="text-sm text-muted-foreground flex items-center">
                              <MapPin className="w-3 h-3 mr-1" />
                              {listing.address}
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="flex items-center">
                            <Bed className="w-4 h-4 mr-1" />
                            {listing.bedrooms}
                          </div>
                          <div className="flex items-center">
                            <Bath className="w-4 h-4 mr-1" />
                            {listing.bathrooms}
                          </div>
                          <div className="flex items-center">
                            <Square className="w-4 h-4 mr-1" />
                            {listing.squareFeet} sqft
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">${listing.rent.toLocaleString()}/mo</div>
                        <div className="text-sm text-muted-foreground">
                          Available {new Date(listing.availableDate).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-sm">{listing.views} views</div>
                          <div className="text-sm">{listing.applications} applications</div>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(listing.status)}</TableCell>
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
                              View Listing
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit Listing
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handlePublishListing(listing.id)}>
                              <Share2 className="mr-2 h-4 w-4" />
                              Publish to Platforms
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <ExternalLink className="mr-2 h-4 w-4" />
                              View Public Page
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

        <TabsContent value="applications" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center space-x-2">
                <div className="relative">
                  <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search applications..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-8 w-80"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Applicant</TableHead>
                    <TableHead>Property</TableHead>
                    <TableHead>Financial Info</TableHead>
                    <TableHead>Move-in Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredApplications.map((application) => (
                    <TableRow key={application.id}>
                      <TableCell>
                        <div>
                          <div className="font-medium">{application.applicantName}</div>
                          <div className="text-sm text-muted-foreground">{application.applicantEmail}</div>
                          <div className="text-sm text-muted-foreground">{application.applicantPhone}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">{application.listingTitle}</div>
                        <div className="text-sm text-muted-foreground">
                          Applied {new Date(application.applicationDate).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          <div className="text-sm">Income: ${application.monthlyIncome.toLocaleString()}/mo</div>
                          {application.creditScore && (
                            <div className="text-sm">Credit: {application.creditScore}</div>
                          )}
                          <div className="text-sm">{application.employmentStatus}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          {new Date(application.moveInDate).toLocaleDateString()}
                        </div>
                      </TableCell>
                      <TableCell>{getApplicationStatusBadge(application.status)}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleViewApplication(application.id)}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Application
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <CheckCircle className="mr-2 h-4 w-4" />
                              Approve Application
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <XCircle className="mr-2 h-4 w-4" />
                              Reject Application
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <FileText className="mr-2 h-4 w-4" />
                              Run Background Check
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
      </Tabs>
    </div>
  );
}
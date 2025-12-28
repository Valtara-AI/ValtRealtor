"use client";

import {
    Calendar,
    CheckCircle,
    DollarSign,
    Eye,
    Mail,
    MapPin,
    Phone,
    Plus,
    Search,
    Star,
    User
} from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { StatusBadge } from '../ui/status-badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Textarea } from '../ui/textarea';

interface MaintenanceRequest {
  id: string;
  title: string;
  description: string;
  property: string;
  unit: string;
  tenant: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'assigned' | 'in-progress' | 'completed';
  category: 'plumbing' | 'electrical' | 'hvac' | 'appliance' | 'other';
  dateCreated: string;
  assignedVendor?: string;
  estimatedCost?: number;
  actualCost?: number;
}

interface Vendor {
  id: string;
  name: string;
  category: string[];
  rating: number;
  reviewCount: number;
  phone: string;
  email: string;
  location: string;
  hourlyRate?: number;
  description: string;
  verified: boolean;
}

const sampleRequests: MaintenanceRequest[] = [
  {
    id: '1',
    title: 'Leaky faucet in kitchen',
    description: 'Kitchen faucet has been dripping continuously for the past week. Tenant reports water pooling around the base.',
    property: '123 Oak Street',
    unit: 'Unit A',
    tenant: 'John Smith',
    priority: 'medium',
    status: 'in-progress',
    category: 'plumbing',
    dateCreated: '2024-01-15',
    assignedVendor: 'Mike\'s Plumbing',
    estimatedCost: 150,
  },
  {
    id: '2',
    title: 'Air conditioning not working',
    description: 'AC unit stopped working yesterday. Unit is getting very warm.',
    property: '456 Pine Avenue',
    unit: 'Unit 2B',
    tenant: 'Sarah Johnson',
    priority: 'high',
    status: 'pending',
    category: 'hvac',
    dateCreated: '2024-01-16',
  },
  {
    id: '3',
    title: 'Electrical outlet not working',
    description: 'Bathroom outlet stopped working. May be a GFCI issue.',
    property: '789 Elm Street',
    unit: 'Unit 1A',
    tenant: 'Michael Chen',
    priority: 'medium',
    status: 'completed',
    category: 'electrical',
    dateCreated: '2024-01-10',
    assignedVendor: 'Elite Electric',
    estimatedCost: 120,
    actualCost: 95,
  },
];

const sampleVendors: Vendor[] = [
  {
    id: '1',
    name: 'Mike\'s Plumbing',
    category: ['plumbing'],
    rating: 4.8,
    reviewCount: 127,
    phone: '(555) 123-4567',
    email: 'mike@mikesplumbing.com',
    location: 'Downtown Area',
    hourlyRate: 75,
    description: 'Licensed plumber with 15+ years experience. Specializes in residential repairs and installations.',
    verified: true,
  },
  {
    id: '2',
    name: 'Elite Electric',
    category: ['electrical'],
    rating: 4.9,
    reviewCount: 89,
    phone: '(555) 234-5678',
    email: 'info@eliteelectric.com',
    location: 'Citywide Service',
    hourlyRate: 85,
    description: 'Licensed electricians available 24/7 for emergency repairs and installations.',
    verified: true,
  },
  {
    id: '3',
    name: 'Cool Air HVAC',
    category: ['hvac'],
    rating: 4.7,
    reviewCount: 156,
    phone: '(555) 345-6789',
    email: 'service@coolair.com',
    location: 'Metro Area',
    hourlyRate: 90,
    description: 'HVAC specialists with certified technicians. Same-day service available.',
    verified: true,
  },
  {
    id: '4',
    name: 'Fix-It-All Services',
    category: ['appliance', 'other'],
    rating: 4.5,
    reviewCount: 203,
    phone: '(555) 456-7890',
    email: 'hello@fixitall.com',
    location: 'Local Area',
    hourlyRate: 65,
    description: 'General maintenance and appliance repair. No job too small!',
    verified: false,
  },
  {
    id: '5',
    name: 'Sparkle Clean Services',
    category: ['other'],
    rating: 4.6,
    reviewCount: 78,
    phone: '(555) 567-8901',
    email: 'info@sparkleclean.com',
    location: 'Metro Area',
    hourlyRate: 35,
    description: 'Professional cleaning services for move-outs, deep cleaning, and maintenance.',
    verified: true,
  },
  {
    id: '6',
    name: 'SecureLock Locksmiths',
    category: ['other'],
    rating: 4.8,
    reviewCount: 45,
    phone: '(555) 678-9012',
    email: 'locks@securelock.com',
    location: 'Citywide Service',
    hourlyRate: 80,
    description: 'Licensed locksmith services. Lock changes, repairs, and emergency lockouts.',
    verified: true,
  },
];

export function MaintenancePage() {
  const [activeTab, setActiveTab] = useState('requests');
  const [requests, setRequests] = useState<MaintenanceRequest[]>(sampleRequests);
  const [vendors, setVendors] = useState<Vendor[]>(sampleVendors);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRequest, setSelectedRequest] = useState<MaintenanceRequest | null>(null);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [isAddRequestOpen, setIsAddRequestOpen] = useState(false);

  const filteredRequests = requests.filter(request =>
    request.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
    request.tenant.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredVendors = vendors.filter(vendor =>
    vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    vendor.category.some(cat => cat.toLowerCase().includes(searchTerm.toLowerCase())) ||
    vendor.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-destructive text-destructive-foreground';
      case 'high': return 'bg-warning text-warning-foreground';
      case 'medium': return 'bg-warning/60 text-warning-foreground';
      case 'low': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const handleAddRequest = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    
    const newRequest: MaintenanceRequest = {
      id: Date.now().toString(),
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      property: formData.get('property') as string,
      unit: formData.get('unit') as string,
      tenant: formData.get('tenant') as string,
      priority: formData.get('priority') as 'low' | 'medium' | 'high' | 'urgent',
      status: 'pending',
      category: formData.get('category') as 'plumbing' | 'electrical' | 'hvac' | 'appliance' | 'other',
      dateCreated: new Date().toISOString().split('T')[0],
    };

    setRequests([newRequest, ...requests]);
    setIsAddRequestOpen(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Maintenance</h1>
          <p className="text-muted-foreground">Manage maintenance requests and vendor marketplace</p>
        </div>
        <Dialog open={isAddRequestOpen} onOpenChange={setIsAddRequestOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Request
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create Maintenance Request</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddRequest} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Title</Label>
                  <Input id="title" name="title" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Select name="category" required>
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
                  <Label htmlFor="property">Property</Label>
                  <Input id="property" name="property" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unit">Unit</Label>
                  <Input id="unit" name="unit" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tenant">Tenant</Label>
                  <Input id="tenant" name="tenant" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <Select name="priority" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" rows={3} required />
              </div>
              <div className="flex gap-3 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsAddRequestOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Create Request</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="requests">Maintenance Requests</TabsTrigger>
          <TabsTrigger value="vendors">Vendor Marketplace</TabsTrigger>
        </TabsList>

        <TabsContent value="requests" className="space-y-6">
          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search requests..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Requests */}
          <div className="space-y-4">
            {filteredRequests.map((request) => (
              <Card key={request.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold">{request.title}</h3>
                        <Badge variant="secondary" className={getPriorityColor(request.priority)}>
                          {request.priority}
                        </Badge>
                        <StatusBadge 
                          status={request.status === 'completed' ? 'completed' : 
                                 request.status === 'in-progress' ? 'maintenance' : 'pending'} 
                        />
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          <span>{request.property} - {request.unit}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          <span>{request.tenant}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(request.dateCreated).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{request.description}</p>
                      {request.assignedVendor && (
                        <p className="text-sm">Assigned to: <span className="font-medium">{request.assignedVendor}</span></p>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {request.estimatedCost && (
                        <div className="text-right text-sm">
                          <p className="text-muted-foreground">Est. Cost:</p>
                          <p className="font-medium">${request.estimatedCost}</p>
                        </div>
                      )}
                      <Button size="sm" variant="outline" onClick={() => setSelectedRequest(request)}>
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="vendors" className="space-y-6">
          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search vendors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Vendors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVendors.map((vendor) => (
              <Card key={vendor.id} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedVendor(vendor)}>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {vendor.name.split(' ').map(n => n.charAt(0)).join('').toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{vendor.name}</h3>
                          {vendor.verified && (
                            <CheckCircle className="w-4 h-4 text-success" />
                          )}
                        </div>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="w-4 h-4 fill-warning text-warning" />
                          <span>{vendor.rating}</span>
                          <span className="text-muted-foreground">({vendor.reviewCount})</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm mb-4">
                    <div className="flex flex-wrap gap-1">
                      {vendor.category.map((cat) => (
                        <Badge key={cat} variant="secondary" className="text-xs">
                          {cat}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span>{vendor.location}</span>
                    </div>
                    {vendor.hourlyRate && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <DollarSign className="w-4 h-4" />
                        <span>${vendor.hourlyRate}/hour</span>
                      </div>
                    )}
                  </div>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {vendor.description}
                  </p>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Phone className="w-4 h-4 mr-2" />
                      Call
                    </Button>
                    <Button size="sm" className="flex-1">
                      Request Quote
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Request Detail Dialog */}
      <Dialog open={!!selectedRequest} onOpenChange={() => setSelectedRequest(null)}>
        <DialogContent className="max-w-3xl">
          {selectedRequest && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3">
                  <DialogTitle>{selectedRequest.title}</DialogTitle>
                  <Badge variant="secondary" className={getPriorityColor(selectedRequest.priority)}>
                    {selectedRequest.priority}
                  </Badge>
                  <StatusBadge 
                    status={selectedRequest.status === 'completed' ? 'completed' : 
                           selectedRequest.status === 'in-progress' ? 'maintenance' : 'pending'} 
                  />
                </div>
              </DialogHeader>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Request Details</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Property:</span>
                        <span>{selectedRequest.property} - {selectedRequest.unit}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Tenant:</span>
                        <span>{selectedRequest.tenant}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Category:</span>
                        <span className="capitalize">{selectedRequest.category}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Date Created:</span>
                        <span>{new Date(selectedRequest.dateCreated).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Description</h4>
                    <p className="text-sm text-muted-foreground">{selectedRequest.description}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {selectedRequest.assignedVendor && (
                    <div>
                      <h4 className="font-semibold mb-2">Assigned Vendor</h4>
                      <p className="font-medium">{selectedRequest.assignedVendor}</p>
                    </div>
                  )}

                  <div>
                    <h4 className="font-semibold mb-2">Cost Information</h4>
                    <div className="space-y-2 text-sm">
                      {selectedRequest.estimatedCost && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Estimated Cost:</span>
                          <span>${selectedRequest.estimatedCost}</span>
                        </div>
                      )}
                      {selectedRequest.actualCost && (
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Actual Cost:</span>
                          <span className="font-medium">${selectedRequest.actualCost}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 justify-end">
                <Button variant="outline">Edit Request</Button>
                {!selectedRequest.assignedVendor ? (
                  <Button>Assign Vendor</Button>
                ) : selectedRequest.status !== 'completed' ? (
                  <Button>Mark Complete</Button>
                ) : (
                  <Button variant="outline">View Invoice</Button>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Vendor Detail Dialog */}
      <Dialog open={!!selectedVendor} onOpenChange={() => setSelectedVendor(null)}>
        <DialogContent className="max-w-2xl">
          {selectedVendor && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4">
                  <Avatar className="w-16 h-16">
                    <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                      {selectedVendor.name.split(' ').map(n => n.charAt(0)).join('').toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <DialogTitle>{selectedVendor.name}</DialogTitle>
                      {selectedVendor.verified && (
                        <CheckCircle className="w-5 h-5 text-success" />
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-warning text-warning" />
                      <span>{selectedVendor.rating}</span>
                      <span className="text-muted-foreground">({selectedVendor.reviewCount} reviews)</span>
                    </div>
                  </div>
                </div>
              </DialogHeader>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">Services</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedVendor.category.map((cat) => (
                      <Badge key={cat} variant="secondary" className="capitalize">
                        {cat}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Contact Information</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <span>{selectedVendor.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <span>{selectedVendor.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span>{selectedVendor.location}</span>
                    </div>
                    {selectedVendor.hourlyRate && (
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                        <span>${selectedVendor.hourlyRate}/hour</span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">About</h4>
                  <p className="text-sm text-muted-foreground">{selectedVendor.description}</p>
                </div>
              </div>
              
              <div className="flex gap-3 justify-end">
                <Button variant="outline">
                  <Phone className="w-4 h-4 mr-2" />
                  Call Vendor
                </Button>
                <Button variant="outline">
                  <Mail className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
                <Button>
                  Request Quote
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
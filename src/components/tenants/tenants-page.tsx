"use client";

import {
    Calendar,
    DollarSign,
    FileText,
    Mail,
    MapPin,
    MessageSquare,
    Phone,
    Plus,
    Search,
    User
} from 'lucide-react';
import { useState } from 'react';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { StatusBadge } from '../ui/status-badge';

interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  property: string;
  unit: string;
  rent: number;
  leaseStart: string;
  leaseEnd: string;
  status: 'active' | 'pending' | 'overdue';
  avatar?: string;
  creditScore?: number;
  emergencyContact?: {
    name: string;
    phone: string;
  };
}

const sampleTenants: Tenant[] = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@email.com',
    phone: '(555) 123-4567',
    property: '123 Oak Street',
    unit: 'Unit A',
    rent: 1200,
    leaseStart: '2024-01-01',
    leaseEnd: '2024-12-31',
    status: 'active',
    creditScore: 750,
    emergencyContact: {
      name: 'Jane Smith',
      phone: '(555) 987-6543'
    }
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '(555) 234-5678',
    property: '789 Elm Street',
    unit: 'Unit 1A',
    rent: 950,
    leaseStart: '2024-03-01',
    leaseEnd: '2025-02-28',
    status: 'overdue',
    creditScore: 680,
    emergencyContact: {
      name: 'Michael Johnson',
      phone: '(555) 876-5432'
    }
  },
  {
    id: '3',
    name: 'Michael Chen',
    email: 'mchen@email.com',
    phone: '(555) 345-6789',
    property: '456 Pine Avenue',
    unit: 'Unit 2B',
    rent: 1450,
    leaseStart: '2024-06-01',
    leaseEnd: '2025-05-31',
    status: 'active',
    creditScore: 720,
    emergencyContact: {
      name: 'Lisa Chen',
      phone: '(555) 765-4321'
    }
  },
  {
    id: '4',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@email.com',
    phone: '(555) 456-7890',
    property: '321 Maple Drive',
    unit: 'Unit 3C',
    rent: 1100,
    leaseStart: '2024-02-15',
    leaseEnd: '2025-02-14',
    status: 'pending',
    creditScore: 695,
    emergencyContact: {
      name: 'Carlos Rodriguez',
      phone: '(555) 654-3210'
    }
  }
];

export function TenantsPage() {
  const [tenants, setTenants] = useState<Tenant[]>(sampleTenants);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTenant, setSelectedTenant] = useState<Tenant | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredTenants = tenants.filter(tenant =>
    tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tenant.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tenant.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tenant.unit.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddTenant = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    
    const newTenant: Tenant = {
      id: Date.now().toString(),
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      property: formData.get('property') as string,
      unit: formData.get('unit') as string,
      rent: Number(formData.get('rent')),
      leaseStart: formData.get('leaseStart') as string,
      leaseEnd: formData.get('leaseEnd') as string,
      status: 'active',
      creditScore: Number(formData.get('creditScore')) || undefined,
    };

    setTenants([...tenants, newTenant]);
    setIsAddDialogOpen(false);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n.charAt(0)).join('').toUpperCase();
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Tenants</h1>
          <p className="text-muted-foreground">Manage your tenants and rental applications</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Tenant
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Tenant</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddTenant} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" name="name" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" name="email" type="email" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" name="phone" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="creditScore">Credit Score</Label>
                  <Input id="creditScore" name="creditScore" type="number" min="300" max="850" />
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
                  <Label htmlFor="rent">Monthly Rent ($)</Label>
                  <Input id="rent" name="rent" type="number" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="leaseStart">Lease Start Date</Label>
                  <Input id="leaseStart" name="leaseStart" type="date" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="leaseEnd">Lease End Date</Label>
                  <Input id="leaseEnd" name="leaseEnd" type="date" required />
                </div>
              </div>
              <div className="flex gap-3 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Add Tenant</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Search tenants, properties, or units..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Tenants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTenants.map((tenant) => (
          <Card key={tenant.id} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedTenant(tenant)}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      {getInitials(tenant.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold">{tenant.name}</h3>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span>{tenant.property} - {tenant.unit}</span>
                    </div>
                  </div>
                </div>
                <StatusBadge 
                  status={tenant.status === 'active' ? 'paid' : tenant.status === 'pending' ? 'pending' : 'overdue'} 
                />
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="w-4 h-4" />
                  <span>{tenant.email}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Phone className="w-4 h-4" />
                  <span>{tenant.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <DollarSign className="w-4 h-4" />
                  <span>${tenant.rent.toLocaleString()}/month</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>{new Date(tenant.leaseStart).toLocaleDateString()} - {new Date(tenant.leaseEnd).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <Button size="sm" variant="outline" className="flex-1">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Message
                </Button>
                <Button size="sm" variant="outline" className="flex-1">
                  <FileText className="w-4 h-4 mr-2" />
                  Lease
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tenant Detail Dialog */}
      <Dialog open={!!selectedTenant} onOpenChange={() => setSelectedTenant(null)}>
        <DialogContent className="max-w-3xl">
          {selectedTenant && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-4">
                  <Avatar className="w-16 h-16">
                    <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                      {getInitials(selectedTenant.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <DialogTitle className="text-xl">{selectedTenant.name}</DialogTitle>
                    <p className="text-muted-foreground">{selectedTenant.property} - {selectedTenant.unit}</p>
                  </div>
                  <div className="ml-auto">
                    <StatusBadge 
                      status={selectedTenant.status === 'active' ? 'paid' : selectedTenant.status === 'pending' ? 'pending' : 'overdue'} 
                    />
                  </div>
                </div>
              </DialogHeader>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Contact Information</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span>{selectedTenant.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span>{selectedTenant.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Lease Details</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Monthly Rent:</span>
                        <span className="font-medium">${selectedTenant.rent.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Lease Start:</span>
                        <span>{new Date(selectedTenant.leaseStart).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Lease End:</span>
                        <span>{new Date(selectedTenant.leaseEnd).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {selectedTenant.creditScore && (
                    <div>
                      <h4 className="font-semibold mb-2">Credit Information</h4>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Credit Score:</span>
                        <span className="font-medium text-lg">{selectedTenant.creditScore}</span>
                      </div>
                    </div>
                  )}

                  {selectedTenant.emergencyContact && (
                    <div>
                      <h4 className="font-semibold mb-2">Emergency Contact</h4>
                      <div className="space-y-1 text-sm">
                        <p className="font-medium">{selectedTenant.emergencyContact.name}</p>
                        <p className="text-muted-foreground">{selectedTenant.emergencyContact.phone}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex gap-3 justify-end">
                <Button variant="outline">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
                <Button variant="outline">
                  <FileText className="w-4 h-4 mr-2" />
                  View Lease
                </Button>
                <Button>
                  <DollarSign className="w-4 h-4 mr-2" />
                  Record Payment
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {filteredTenants.length === 0 && (
        <div className="text-center py-12">
          <User className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No tenants found</h3>
          <p className="text-muted-foreground mb-4">
            {searchTerm ? 'Try adjusting your search terms' : 'Get started by adding your first tenant'}
          </p>
          {!searchTerm && (
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Tenant
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
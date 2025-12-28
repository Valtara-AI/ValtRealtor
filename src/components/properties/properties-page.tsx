"use client";
import {
  Bath,
  Bed,
  Building2,
  Edit,
  Eye,
  MapPin,
  MoreHorizontal,
  Plus,
  Search,
  Square
} from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { StatusBadge } from '../ui/status-badge';
import { Textarea } from '../ui/textarea';

interface Property {
  id: string;
  address: string;
  unit?: string;
  rent: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  status: 'occupied' | 'vacant' | 'maintenance';
  tenant?: string;
  image: string;
  description: string;
}

const sampleProperties: Property[] = [
  {
    id: '1',
    address: '123 Oak Street',
    unit: 'Unit A',
    rent: 1200,
    bedrooms: 2,
    bathrooms: 1,
    sqft: 850,
    status: 'occupied',
    tenant: 'John Smith',
    image: '/api/placeholder/400/300',
    description: 'Charming 2-bedroom apartment in downtown area with updated kitchen and hardwood floors.',
  },
  {
    id: '2',
    address: '456 Pine Avenue',
    unit: 'Unit 2B',
    rent: 1450,
    bedrooms: 3,
    bathrooms: 2,
    sqft: 1100,
    status: 'vacant',
    image: '/api/placeholder/400/300',
    description: 'Spacious 3-bedroom unit with modern amenities, in-unit laundry, and balcony.',
  },
  {
    id: '3',
    address: '789 Elm Street',
    unit: 'Unit 1A',
    rent: 950,
    bedrooms: 1,
    bathrooms: 1,
    sqft: 600,
    status: 'maintenance',
    tenant: 'Sarah Johnson',
    image: '/api/placeholder/400/300',
    description: 'Cozy studio apartment perfect for single professionals, close to public transportation.',
  },
];

export function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>(sampleProperties);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const filteredProperties = properties.filter(property =>
    property.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    property.unit?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    property.tenant?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddProperty = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    
    const newProperty: Property = {
      id: Date.now().toString(),
      address: formData.get('address') as string,
      unit: formData.get('unit') as string || undefined,
      rent: Number(formData.get('rent')),
      bedrooms: Number(formData.get('bedrooms')),
      bathrooms: Number(formData.get('bathrooms')),
      sqft: Number(formData.get('sqft')),
      status: formData.get('status') as 'occupied' | 'vacant' | 'maintenance',
      description: formData.get('description') as string,
      image: '/api/placeholder/400/300',
    };

    setProperties([...properties, newProperty]);
    setIsAddDialogOpen(false);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Properties</h1>
          <p className="text-muted-foreground">Manage your rental properties and units</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Property
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Property</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddProperty} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" name="address" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="unit">Unit (Optional)</Label>
                  <Input id="unit" name="unit" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rent">Monthly Rent ($)</Label>
                  <Input id="rent" name="rent" type="number" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="status">Status</Label>
                  <Select name="status" required>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="vacant">Vacant</SelectItem>
                      <SelectItem value="occupied">Occupied</SelectItem>
                      <SelectItem value="maintenance">Maintenance</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bedrooms">Bedrooms</Label>
                  <Input id="bedrooms" name="bedrooms" type="number" min="0" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bathrooms">Bathrooms</Label>
                  <Input id="bathrooms" name="bathrooms" type="number" min="0" step="0.5" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sqft">Square Feet</Label>
                  <Input id="sqft" name="sqft" type="number" min="0" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" rows={3} />
              </div>
              <div className="flex gap-3 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Add Property</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          placeholder="Search properties, units, or tenants..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.map((property) => (
          <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              <ImageWithFallback
                src={property.image}
                alt={property.address}
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-3 right-3">
                <StatusBadge 
                  status={property.status === 'occupied' ? 'paid' : property.status === 'vacant' ? 'pending' : 'maintenance'} 
                />
              </div>
            </div>
            
            <CardContent className="p-4 space-y-3">
              <div className="space-y-1">
                <h3 className="font-semibold">{property.address}</h3>
                {property.unit && (
                  <p className="text-sm text-muted-foreground">{property.unit}</p>
                )}
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span>{property.address}</span>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Bed className="w-4 h-4" />
                    <span>{property.bedrooms}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Bath className="w-4 h-4" />
                    <span>{property.bathrooms}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Square className="w-4 h-4" />
                    <span>{property.sqft} ft²</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-semibold">${property.rent.toLocaleString()}/mo</p>
                  {property.tenant && (
                    <p className="text-sm text-muted-foreground">Tenant: {property.tenant}</p>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="ghost" onClick={() => setSelectedProperty(property)}>
                    <Eye className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="ghost">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Property Detail Dialog */}
      <Dialog open={!!selectedProperty} onOpenChange={() => setSelectedProperty(null)}>
        <DialogContent className="max-w-4xl">
          {selectedProperty && (
            <>
              <DialogHeader>
                <DialogTitle>
                  {selectedProperty.address}
                  {selectedProperty.unit && ` - ${selectedProperty.unit}`}
                </DialogTitle>
              </DialogHeader>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <ImageWithFallback
                    src={selectedProperty.image}
                    alt={selectedProperty.address}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                </div>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-3 bg-accent rounded-lg">
                      <Bed className="w-5 h-5 mx-auto mb-1" />
                      <p className="text-sm font-medium">{selectedProperty.bedrooms} Beds</p>
                    </div>
                    <div className="p-3 bg-accent rounded-lg">
                      <Bath className="w-5 h-5 mx-auto mb-1" />
                      <p className="text-sm font-medium">{selectedProperty.bathrooms} Baths</p>
                    </div>
                    <div className="p-3 bg-accent rounded-lg">
                      <Square className="w-5 h-5 mx-auto mb-1" />
                      <p className="text-sm font-medium">{selectedProperty.sqft} ft²</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold">Monthly Rent</h4>
                    <p className="text-2xl font-bold text-primary">${selectedProperty.rent.toLocaleString()}</p>
                  </div>
                  
                  <div className="space-y-2">
                    <h4 className="font-semibold">Status</h4>
                    <StatusBadge 
                      status={selectedProperty.status === 'occupied' ? 'paid' : selectedProperty.status === 'vacant' ? 'pending' : 'maintenance'} 
                    />
                  </div>
                  
                  {selectedProperty.tenant && (
                    <div className="space-y-2">
                      <h4 className="font-semibold">Current Tenant</h4>
                      <p>{selectedProperty.tenant}</p>
                    </div>
                  )}
                </div>
              </div>
              
              {selectedProperty.description && (
                <div className="space-y-2">
                  <h4 className="font-semibold">Description</h4>
                  <p className="text-muted-foreground">{selectedProperty.description}</p>
                </div>
              )}
              
              <div className="flex gap-3 justify-end">
                <Button variant="outline">Edit Property</Button>
                <Button>Create Listing</Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {filteredProperties.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No properties found</h3>
          <p className="text-muted-foreground mb-4">
            {searchTerm ? 'Try adjusting your search terms' : 'Get started by adding your first property'}
          </p>
          {!searchTerm && (
            <Button onClick={() => setIsAddDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Property
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
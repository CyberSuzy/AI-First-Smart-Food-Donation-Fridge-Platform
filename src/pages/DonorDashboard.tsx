import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { MapPin, Filter, Clock, Users, Package, Heart, Search, Navigation } from 'lucide-react';
import MapView from '@/components/MapView';

interface Fridge {
  id: string;
  name: string;
  address: string;
  distance: string;
  lat: number;
  lng: number;
  status: 'available' | 'full' | 'offline';
  acceptedCategories: string[];
  capacity: number;
  currentLoad: number;
}

const mockFridges: Fridge[] = [
  {
    id: '1',
    name: 'Marina Mall Community Fridge',
    address: 'Dubai Marina Mall, Ground Floor',
    distance: '0.8 km',
    lat: 25.0773,
    lng: 55.1395,
    status: 'available',
    acceptedCategories: ['ready-to-eat', 'packaged', 'produce'],
    capacity: 100,
    currentLoad: 35
  },
  {
    id: '2',
    name: 'Al Zahiyah Fridge',
    address: 'Al Zahiyah Park, Abu Dhabi',
    distance: '1.2 km',
    lat: 24.4967,
    lng: 54.3781,
    status: 'available',
    acceptedCategories: ['packaged', 'produce', 'frozen'],
    capacity: 80,
    currentLoad: 60
  },
  {
    id: '3',
    name: 'University City Hub',
    address: 'Higher Colleges of Technology',
    distance: '2.5 km',
    lat: 25.2842,
    lng: 55.4524,
    status: 'full',
    acceptedCategories: ['ready-to-eat', 'packaged'],
    capacity: 60,
    currentLoad: 60
  }
];

interface DonorDashboardProps {
  onStartDonation: (fridgeId: string) => void;
}

const DonorDashboard: React.FC<DonorDashboardProps> = ({ onStartDonation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [showMap, setShowMap] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'success';
      case 'full': return 'warning';
      case 'offline': return 'destructive';
      default: return 'secondary';
    }
  };

  const getCapacityColor = (percentage: number) => {
    if (percentage < 50) return 'bg-success';
    if (percentage < 80) return 'bg-warning';
    return 'bg-destructive';
  };

  if (showMap) {
    return (
      <MapView 
        fridges={mockFridges}
        onClose={() => setShowMap(false)}
        onFridgeSelect={onStartDonation}
        userRole="donor"
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Find Community Fridges</h1>
        <p className="text-muted-foreground">Share your abundance with the community</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <Card className="bg-gradient-subtle">
          <CardContent className="p-4 text-center">
            <Heart className="w-6 h-6 text-primary mx-auto mb-2" />
            <div className="text-2xl font-bold text-primary">12</div>
            <div className="text-xs text-muted-foreground">Donations</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-subtle">
          <CardContent className="p-4 text-center">
            <Package className="w-6 h-6 text-accent mx-auto mb-2" />
            <div className="text-2xl font-bold text-accent">48</div>
            <div className="text-xs text-muted-foreground">Items Shared</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-subtle">
          <CardContent className="p-4 text-center">
            <Users className="w-6 h-6 text-success mx-auto mb-2" />
            <div className="text-2xl font-bold text-success">156</div>
            <div className="text-xs text-muted-foreground">People Helped</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-subtle">
          <CardContent className="p-4 text-center">
            <MapPin className="w-6 h-6 text-warning mx-auto mb-2" />
            <div className="text-2xl font-bold text-warning">8</div>
            <div className="text-xs text-muted-foreground">Fridges Used</div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by location or fridge name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
          <Button variant="outline" size="sm">
            <Navigation className="w-4 h-4 mr-2" />
            Near Me
          </Button>
        </div>
      </div>

      {/* Fridges List */}
      <div className="grid gap-4">
        {mockFridges.map((fridge) => {
          const capacityPercentage = (fridge.currentLoad / fridge.capacity) * 100;
          
          return (
            <Card key={fridge.id} className="hover:shadow-soft transition-smooth">
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-lg">{fridge.name}</h3>
                        <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                          <MapPin className="w-3 h-3" />
                          {fridge.address} • {fridge.distance}
                        </p>
                      </div>
                      <Badge variant={getStatusColor(fridge.status) as any}>
                        {fridge.status.charAt(0).toUpperCase() + fridge.status.slice(1)}
                      </Badge>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-3">
                      {fridge.acceptedCategories.map((category) => (
                        <Badge key={category} variant="outline" className="text-xs">
                          {category}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-smooth ${getCapacityColor(capacityPercentage)}`}
                            style={{ width: `${capacityPercentage}%` }}
                          />
                        </div>
                        <span>{Math.round(capacityPercentage)}% full</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        Open 24/7
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      disabled={fridge.status === 'offline'}
                    >
                      View Details
                    </Button>
                    <Button 
                      variant={fridge.status === 'available' ? 'hero' : 'secondary'}
                      size="sm"
                      disabled={fridge.status !== 'available'}
                      onClick={() => onStartDonation(fridge.id)}
                    >
                      {fridge.status === 'available' ? 'Donate Here' : fridge.status === 'full' ? 'Full' : 'Offline'}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Map View Toggle */}
      <div className="fixed bottom-20 md:bottom-6 right-6">
        <Button 
          variant="default" 
          className="shadow-glow"
          onClick={() => setShowMap(true)}
        >
          <MapPin className="w-4 h-4 mr-2" />
          Map View
        </Button>
      </div>
    </div>
  );
};

export default DonorDashboard;
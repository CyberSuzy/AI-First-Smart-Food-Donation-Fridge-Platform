import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { MapPin, Search, Clock, Leaf, Heart, QrCode, AlertCircle, Star } from 'lucide-react';
import MapView from '@/components/MapView';

interface FoodItem {
  id: string;
  title: string;
  category: 'ready-to-eat' | 'packaged' | 'produce' | 'frozen';
  expiryDate: string;
  weight: string;
  isHalal: boolean;
  allergens: string[];
  fridgeName: string;
  fridgeDistance: string;
  trayNumber: number;
  available: boolean;
}

const mockFoodItems: FoodItem[] = [
  {
    id: '1',
    title: 'Fresh Sandwich Pack',
    category: 'ready-to-eat',
    expiryDate: '2024-08-25',
    weight: '300g',
    isHalal: true,
    allergens: ['gluten'],
    fridgeName: 'Marina Mall Fridge',
    fridgeDistance: '0.8 km',
    trayNumber: 3,
    available: true
  },
  {
    id: '2',
    title: 'Rice & Curry Box',
    category: 'ready-to-eat',
    expiryDate: '2024-08-25',
    weight: '400g',
    isHalal: true,
    allergens: [],
    fridgeName: 'Al Zahiyah Fridge',
    fridgeDistance: '1.2 km',
    trayNumber: 1,
    available: true
  },
  {
    id: '3',
    title: 'Fresh Apples',
    category: 'produce',
    expiryDate: '2024-08-28',
    weight: '500g',
    isHalal: true,
    allergens: [],
    fridgeName: 'University City Hub',
    fridgeDistance: '2.5 km',
    trayNumber: 5,
    available: true
  },
  {
    id: '4',
    title: 'Frozen Chicken',
    category: 'frozen',
    expiryDate: '2024-09-05',
    weight: '1kg',
    isHalal: true,
    allergens: [],
    fridgeName: 'Marina Mall Fridge',
    fridgeDistance: '0.8 km',
    trayNumber: 7,
    available: false
  }
];

interface RecipientDashboardProps {
  verificationStatus: 'Pending' | 'Verified' | 'Rejected';
  onRequestPickup: (itemId: string) => void;
  onScanFridge: () => void;
}

const RecipientDashboard: React.FC<RecipientDashboardProps> = ({ 
  verificationStatus, 
  onRequestPickup, 
  onScanFridge 
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showMap, setShowMap] = useState(false);

  // Mock fridges for map view
  const mockFridgesForMap = [
    {
      id: '1',
      name: 'Marina Mall Community Fridge',
      address: 'Dubai Marina Mall, Ground Floor',
      lat: 25.0773,
      lng: 55.1395,
      status: 'available' as const,
      acceptedCategories: ['ready-to-eat', 'packaged', 'produce'],
      capacity: 100,
      currentLoad: 35
    },
    {
      id: '2',
      name: 'Al Zahiyah Fridge',
      address: 'Al Zahiyah Park, Abu Dhabi',
      lat: 24.4967,
      lng: 54.3781,
      status: 'available' as const,
      acceptedCategories: ['packaged', 'produce', 'frozen'],
      capacity: 80,
      currentLoad: 60
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'ready-to-eat': return '🍱';
      case 'packaged': return '📦';
      case 'produce': return '🥬';
      case 'frozen': return '❄️';
      default: return '🍽️';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'ready-to-eat': return 'bg-accent/10 text-accent';
      case 'packaged': return 'bg-primary/10 text-primary';
      case 'produce': return 'bg-success/10 text-success';
      case 'frozen': return 'bg-blue-500/10 text-blue-600 dark:text-blue-400';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const isVerified = verificationStatus === 'Verified';

  if (showMap) {
    return (
      <MapView 
        fridges={mockFridgesForMap}
        onClose={() => setShowMap(false)}
        onFridgeSelect={(fridgeId) => {
          setShowMap(false);
          // In real app, would navigate to fridge items
          console.log('Selected fridge:', fridgeId);
        }}
        userRole="recipient"
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-20 md:pb-6">
      {/* Verification Status Banner */}
      {!isVerified && (
        <Card className={`mb-6 ${verificationStatus === 'Rejected' ? 'border-destructive' : 'border-warning'}`}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <AlertCircle className={`w-5 h-5 ${verificationStatus === 'Rejected' ? 'text-destructive' : 'text-warning'}`} />
              <div className="flex-1">
                <h3 className="font-medium">
                  {verificationStatus === 'Pending' ? 'Verification Pending' : 'Verification Required'}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {verificationStatus === 'Pending' 
                    ? 'Your account is being reviewed. You can browse items but cannot collect them yet.'
                    : 'Your verification was not approved. Please update your information and try again.'
                  }
                </p>
              </div>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => window.location.href = '/recipient/verification'}
              >
                {verificationStatus === 'Pending' ? 'View Status' : 'Retry Verification'}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Available Food</h1>
        <p className="text-muted-foreground">
          Find fresh food from your community {!isVerified && '(verification required to collect)'}
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <Card className="bg-gradient-primary/5 border-primary/20 hover:shadow-glow transition-smooth cursor-pointer" onClick={onScanFridge}>
          <CardContent className="p-6 text-center">
            <QrCode className="w-12 h-12 text-primary mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Scan Fridge QR</h3>
            <p className="text-sm text-muted-foreground">Scan a fridge to see its available items</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-subtle hover:shadow-soft transition-smooth cursor-pointer" onClick={() => setShowMap(true)}>
          <CardContent className="p-6 text-center">
            <MapPin className="w-12 h-12 text-primary mx-auto mb-3" />
            <h3 className="font-semibold mb-2">Browse Map</h3>
            <p className="text-sm text-muted-foreground">Find fridges and food near you</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search for food items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {['all', 'ready-to-eat', 'packaged', 'produce', 'frozen'].map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="whitespace-nowrap"
            >
              {category === 'all' ? 'All' : category.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
            </Button>
          ))}
        </div>
      </div>

      {/* Food Items Grid */}
      <div className="grid gap-4">
        {mockFoodItems.map((item) => {
          const isExpiringSoon = new Date(item.expiryDate) <= new Date(Date.now() + 24 * 60 * 60 * 1000);
          
          return (
            <Card key={item.id} className={`hover:shadow-soft transition-smooth ${!item.available ? 'opacity-60' : ''}`}>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-2xl">{getCategoryIcon(item.category)}</span>
                          <div>
                            <h3 className="font-semibold text-lg">{item.title}</h3>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge className={getCategoryColor(item.category)}>
                                {item.category.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                              </Badge>
                              {item.isHalal && (
                                <Badge variant="outline" className="text-xs">
                                  Halal
                                </Badge>
                              )}
                              {isExpiringSoon && (
                                <Badge variant="warning" className="text-xs">
                                  Expires Soon
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Expires: {new Date(item.expiryDate).toLocaleDateString()}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {item.fridgeName} • {item.fridgeDistance}
                          </div>
                          <div className="text-sm text-muted-foreground">Weight: {item.weight}</div>
                          <div>Tray #{item.trayNumber}</div>
                        </div>

                        {item.allergens.length > 0 && (
                          <div className="text-xs text-muted-foreground">
                            <span className="font-medium">Allergens:</span> {item.allergens.join(', ')}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 sm:items-end">
                    {item.available ? (
                      <Button 
                        variant="hero"
                        size="sm"
                        disabled={!isVerified}
                        onClick={() => onRequestPickup(item.id)}
                        className="w-full sm:w-auto"
                      >
                        {isVerified ? 'Request Pickup' : 'Verify Account'}
                      </Button>
                    ) : (
                      <Button variant="secondary" size="sm" disabled className="w-full sm:w-auto">
                        Reserved
                      </Button>
                    )}
                    <Button variant="outline" size="sm" className="w-full sm:w-auto">
                      <Heart className="w-3 h-3 mr-1" />
                      Save
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Nutrition Tips Card */}
      <Card className="mt-8 bg-gradient-subtle">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <Leaf className="w-6 h-6 text-success" />
            <h3 className="font-semibold">Today's Nutrition Tip</h3>
          </div>
          <p className="text-sm text-muted-foreground">
            When collecting produce, store fruits and vegetables separately. Most fruits produce ethylene gas which can cause vegetables to spoil faster.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default RecipientDashboard;
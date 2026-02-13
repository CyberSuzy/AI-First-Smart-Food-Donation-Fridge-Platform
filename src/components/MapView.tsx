import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { X, MapPin, Navigation, Layers } from 'lucide-react';

// Note: In production, this should be from environment variables
// For now, we'll show a placeholder message
const MAPBOX_TOKEN = 'your-mapbox-token-here';

interface Fridge {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  status: 'available' | 'full' | 'offline';
  acceptedCategories: string[];
  capacity: number;
  currentLoad: number;
}

interface MapViewProps {
  fridges: Fridge[];
  onClose: () => void;
  onFridgeSelect: (fridgeId: string) => void;
  userRole: 'donor' | 'recipient';
}

const MapView: React.FC<MapViewProps> = ({ fridges, onClose, onFridgeSelect, userRole }) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [selectedFridge, setSelectedFridge] = useState<Fridge | null>(null);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);

  // Mock Dubai coordinates as center
  const dubaiCenter: [number, number] = [55.2708, 25.2048];

  useEffect(() => {
    if (!mapContainer.current) return;

    // Check if Mapbox token is available
    if (!MAPBOX_TOKEN || MAPBOX_TOKEN === 'your-mapbox-token-here') {
      setMapError('Mapbox access token required. Please configure your Mapbox API key.');
      return;
    }

    try {
      mapboxgl.accessToken = MAPBOX_TOKEN;
      
      map.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: 'mapbox://styles/mapbox/light-v11',
        center: dubaiCenter,
        zoom: 11,
      });

      // Add navigation controls
      map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

      // Add geolocate control
      const geolocate = new mapboxgl.GeolocateControl({
        positionOptions: {
          enableHighAccuracy: true
        },
        trackUserLocation: true,
        showUserHeading: true
      });
      
      map.current.addControl(geolocate, 'top-right');

      // Add fridge markers
      fridges.forEach((fridge) => {
        const statusColor = {
          available: '#22c55e',
          full: '#f59e0b', 
          offline: '#ef4444'
        }[fridge.status];

        // Create marker element
        const markerEl = document.createElement('div');
        markerEl.className = 'custom-marker';
        markerEl.style.cssText = `
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background-color: ${statusColor};
          border: 3px solid white;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        `;
        
        // Add icon
        const icon = document.createElement('div');
        icon.innerHTML = '🏪';
        icon.style.fontSize = '12px';
        markerEl.appendChild(icon);

        // Create popup
        const popup = new mapboxgl.Popup({
          offset: 25,
          closeButton: false,
          closeOnClick: false
        }).setHTML(`
          <div class="p-2">
            <h3 class="font-semibold text-sm">${fridge.name}</h3>
            <p class="text-xs text-gray-600 mb-2">${fridge.address}</p>
            <div class="flex items-center gap-2 mb-2">
              <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium" 
                    style="background-color: ${statusColor}20; color: ${statusColor}">
                ${fridge.status}
              </span>
              <span class="text-xs">${Math.round((fridge.currentLoad / fridge.capacity) * 100)}% full</span>
            </div>
            <button 
              onclick="window.selectFridge('${fridge.id}')"
              class="w-full px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600 transition-colors"
            >
              ${userRole === 'donor' ? 'Donate Here' : 'View Items'}
            </button>
          </div>
        `);

        // Add marker to map
        new mapboxgl.Marker(markerEl)
          .setLngLat([fridge.lng, fridge.lat])
          .setPopup(popup)
          .addTo(map.current!);

        // Add click handler
        markerEl.addEventListener('click', () => {
          setSelectedFridge(fridge);
        });
      });

      // Global function for popup buttons
      (window as any).selectFridge = (fridgeId: string) => {
        onFridgeSelect(fridgeId);
      };

    } catch (error) {
      console.error('Map initialization error:', error);
      setMapError('Failed to initialize map. Please check your internet connection.');
    }

    return () => {
      map.current?.remove();
      delete (window as any).selectFridge;
    };
  }, [fridges, onFridgeSelect, userRole]);

  // Handle geolocation
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords: [number, number] = [position.coords.longitude, position.coords.latitude];
          setUserLocation(coords);
        },
        (error) => {
          console.log('Geolocation error:', error);
        }
      );
    }
  }, []);

  if (mapError) {
    return (
      <div className="fixed inset-0 bg-background z-50 flex items-center justify-center p-6">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Map Unavailable</h2>
            <p className="text-muted-foreground mb-4">{mapError}</p>
            <div className="space-y-2 text-sm text-muted-foreground mb-4">
              <p>To enable map functionality:</p>
              <ol className="list-decimal list-inside space-y-1 text-left">
                <li>Get a free Mapbox API key at mapbox.com</li>
                <li>Add it to your environment variables</li>
                <li>Configure the map component</li>
              </ol>
            </div>
            <Button onClick={onClose} className="w-full">
              Back to List View
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col">
      {/* Header */}
      <div className="flex-shrink-0 bg-card/95 backdrop-blur-md border-b border-border">
        <div className="flex items-center justify-between p-3 sm:p-4">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
            <h1 className="text-base sm:text-lg font-semibold truncate">Community Fridges</h1>
          </div>
          <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
            <Button variant="outline" size="sm" className="hidden sm:flex">
              <Layers className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Map Container - Takes remaining space */}
      <div className="flex-1 relative">
        <div 
          ref={mapContainer} 
          className="w-full h-full"
          style={{ 
            minHeight: '300px',
            touchAction: 'pan-x pan-y pinch-zoom'
          }}
        />

        {/* Legend - Mobile optimized positioning */}
        <div className="absolute bottom-4 left-2 sm:left-4 bg-card/95 backdrop-blur-sm rounded-lg shadow-soft p-2 sm:p-3">
          <h3 className="text-xs sm:text-sm font-medium mb-1 sm:mb-2">Status</h3>
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-success flex-shrink-0"></div>
              <span>Available</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-warning flex-shrink-0"></div>
              <span>Full</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <div className="w-3 h-3 rounded-full bg-destructive flex-shrink-0"></div>
              <span>Offline</span>
            </div>
          </div>
        </div>

        {/* Selected Fridge Info - Mobile responsive */}
        {selectedFridge && (
          <div className="absolute bottom-4 right-2 sm:right-4 w-full max-w-xs sm:max-w-sm">
            <Card className="shadow-soft mx-2 sm:mx-0">
              <CardContent className="p-3 sm:p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-sm sm:text-base pr-2 leading-tight">{selectedFridge.name}</h3>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setSelectedFridge(null)}
                    className="flex-shrink-0 p-1"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mb-3 leading-tight">{selectedFridge.address}</p>
                
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <Badge 
                    variant={selectedFridge.status === 'available' ? 'success' : selectedFridge.status === 'full' ? 'warning' : 'destructive'}
                    className="text-xs"
                  >
                    {selectedFridge.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    {Math.round((selectedFridge.currentLoad / selectedFridge.capacity) * 100)}% full
                  </span>
                </div>

                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 text-xs sm:text-sm"
                  >
                    <Navigation className="w-3 h-3 mr-1" />
                    <span className="hidden sm:inline">Directions</span>
                    <span className="sm:hidden">Nav</span>
                  </Button>
                  <Button 
                    variant={userRole === 'donor' ? 'hero' : 'default'}
                    size="sm" 
                    className="flex-1 text-xs sm:text-sm"
                    onClick={() => onFridgeSelect(selectedFridge.id)}
                    disabled={selectedFridge.status === 'offline'}
                  >
                    {userRole === 'donor' ? 'Donate' : 'View Items'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default MapView;
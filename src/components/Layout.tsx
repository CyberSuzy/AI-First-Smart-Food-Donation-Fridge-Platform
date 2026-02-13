import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { MapPin, User, Bell, Menu, Languages } from 'lucide-react';

interface User {
  id: string;
  role: 'donor' | 'recipient';
  name: string;
  email: string;
  verificationStatus?: 'Pending' | 'Verified' | 'Rejected';
}

interface LayoutProps {
  user: User;
  children: React.ReactNode;
  currentPage?: string;
  onNavigate?: (page: string) => void;
  onSignOut?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  user, 
  children, 
  currentPage = 'dashboard',
  onNavigate = () => {},
  onSignOut = () => {}
}) => {
  const isDonor = user.role === 'donor';
  const isRecipient = user.role === 'recipient';

  const getVerificationBadge = () => {
    if (!isRecipient || !user.verificationStatus) return null;
    
    const variants = {
      Pending: 'secondary',
      Verified: 'default',
      Rejected: 'destructive'
    } as const;

    return (
      <Badge variant={variants[user.verificationStatus]} className="text-xs">
        {user.verificationStatus}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-md border-b border-border shadow-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <img src="https://i.postimg.cc/KjzBzSrg/Whats-App-Image-2025-08-30-at-21-14-34.jpg" alt="Nourish UAE Logo" className="w-10 h-10 rounded-lg" />
              <div>
                <h1 className="text-xl font-bold">Nourish UAE</h1>
                <div className="flex items-center gap-2">
                  <Badge variant={isDonor ? "secondary" : "default"} className="text-xs">
                    {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </Badge>
                  {getVerificationBadge()}
                </div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              <Button
                variant={currentPage === 'dashboard' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onNavigate('dashboard')}
              >
               <img
  src="https://i.postimg.cc/K8qrChwV/image.png"
  alt="Map Pin Icon"
  className="w-4 h-4 mr-2 inline-block"
/>
                {isDonor ? 'Find Fridges' : 'Browse Food'}
              </Button>
              <Button
                variant={currentPage === 'profile' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => onNavigate('profile')}
              >
                <User className="w-4 h-4 mr-2" />
                Profile
              </Button>
              <Button
                variant="ghost"
                size="sm"
              >
                <Bell className="w-4 h-4" />
              </Button>
            </nav>

            {/* User Menu */}
            <div className="flex items-center">
              <Button variant="ghost" size="sm">
                <Languages className="w-4 h-4" />
              </Button>
              <div className="hidden sm:block text-right">
                <div className="text-sm font-medium">{user.name}</div>
                <div className="text-xs text-muted-foreground">{user.email}</div>
              </div>
              {/* Mobile Menu */}
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-md border-t border-border">
        <div className="flex items-center justify-around py-2">
          <Button
            variant={currentPage === 'dashboard' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onNavigate('dashboard')}
            className="flex-col h-auto py-2 px-3"
          >
            <MapPin className="w-4 h-4 mb-1" />
            <span className="text-xs">{isDonor ? 'Fridges' : 'Browse'}</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="flex-col h-auto py-2 px-3"
          >
            <Bell className="w-4 h-4 mb-1" />
            <span className="text-xs">Alerts</span>
          </Button>
          <Button
            variant={currentPage === 'profile' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => onNavigate('profile')}
            className="flex-col h-auto py-2 px-3"
          >
            <User className="w-4 h-4 mb-1" />
            <span className="text-xs">Profile</span>
          </Button>
        </div>
      </nav>
    </div>
  );
};

export default Layout;
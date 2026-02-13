import React, { useState } from 'react';
import WelcomeScreen from '@/components/WelcomeScreen';
import RoleSelection from '@/components/RoleSelection';
import AuthForm from '@/components/AuthForm';
import Layout from '@/components/Layout';
import DonorDashboard from './DonorDashboard';
import RecipientDashboard from './RecipientDashboard';
import { Button } from '@/components/ui/button';

type AppState = 'welcome' | 'roleSelection' | 'auth' | 'dashboard';
type UserRole = 'donor' | 'recipient';

interface User {
  id: string;
  role: UserRole;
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


const Index = () => {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleGetStarted = () => {
    setAppState('roleSelection');
  };

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setAppState('auth');
  };

  const handleAuthSuccess = (userData: User) => {
    // Set verification status for recipients
    if (userData.role === 'recipient') {
      userData.verificationStatus = 'Verified'; // Mock as verified for demo
    }
    setUser(userData);
    setAppState('dashboard');
  };

  const handleBack = () => {
    if (appState === 'auth') {
      setAppState('roleSelection');
    } else if (appState === 'roleSelection') {
      setAppState('welcome');
    }
  };

  const handleSignOut = () => {
    setUser(null);
    setSelectedRole(null);
    setCurrentPage('dashboard');
    setAppState('welcome');
  };

  const handleStartDonation = (fridgeId: string) => {
    // In a real app, this would navigate to donation flow
    console.log('Starting donation for fridge:', fridgeId);
  };

  const handleRequestPickup = (itemId: string) => {
    // In a real app, this would show pickup request flow
    console.log('Requesting pickup for item:', itemId);
  };

  const handleScanFridge = () => {
    // In a real app, this would open QR scanner
    console.log('Opening QR scanner');
  };

  // Welcome Screen
  if (appState === 'welcome') {
    return <WelcomeScreen onGetStarted={handleGetStarted} />;
  }

  // Role Selection
  if (appState === 'roleSelection') {
    return (
      <RoleSelection 
        onRoleSelect={handleRoleSelect}
        onBack={handleBack}
      />
    );
  }

  // Authentication
  if (appState === 'auth' && selectedRole) {
    return (
      <AuthForm 
        role={selectedRole}
        onBack={handleBack}
        onAuthSuccess={handleAuthSuccess}
      />
    );
  }

  // Main App (Dashboard)
  if (appState === 'dashboard' && user) {
    return (
      <Layout 
        user={user}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onSignOut={handleSignOut}
      >
        {currentPage === 'dashboard' && (
          <>
            {user.role === 'donor' ? (
              <DonorDashboard onStartDonation={handleStartDonation} />
            ) : (
              <RecipientDashboard 
                verificationStatus={user.verificationStatus || 'Pending'}
                onRequestPickup={handleRequestPickup}
                onScanFridge={handleScanFridge}
              />
            )}
          </>
        )}
        
        {currentPage === 'profile' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="bg-card rounded-lg p-8 shadow-soft">
              <h1 className="text-3xl font-bold mb-6">Profile</h1>
              
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-semibold mb-4">Account Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Name</label>
                      <p className="text-lg">{user.name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Email</label>
                      <p className="text-lg">{user.email}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-muted-foreground">Role</label>
                      <p className="text-lg capitalize">{user.role}</p>
                    </div>
                    {user.role === 'recipient' && (
                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Verification Status</label>
                        <p className="text-lg">{user.verificationStatus}</p>
                      </div>
                    )}

                    <Button variant="hero" size="sm" onClick={handleSignOut}>
                                      Sign Out 
                                    </Button>
                  </div>
                </div>
                
                {user.role === 'donor' && (
                  <div>
                    <h2 className="text-xl font-semibold mb-4">Impact Summary</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">12</div>
                        <div className="text-sm text-muted-foreground">Total Donations</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-accent">48</div>
                        <div className="text-sm text-muted-foreground">Items Shared</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-success">156</div>
                        <div className="text-sm text-muted-foreground">People Helped</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-warning">480</div>
                        <div className="text-sm text-muted-foreground">Impact Points</div>
                      </div>
                    </div>
                  </div>
                )}
                
                {user.role === 'recipient' && (
                  <div>
                    <h2 className="text-xl font-semibold mb-4">Collection History</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">8</div>
                        <div className="text-sm text-muted-foreground">Items Collected</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-success">5</div>
                        <div className="text-sm text-muted-foreground">Fridges Visited</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-accent">2.4kg</div>
                        <div className="text-sm text-muted-foreground">Food Saved</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </Layout>
    );
  }

  // Fallback
  return <WelcomeScreen onGetStarted={handleGetStarted} />;
};

export default Index;
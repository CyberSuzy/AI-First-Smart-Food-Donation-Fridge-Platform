import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Heart, HandHeart, ArrowLeft } from 'lucide-react';

interface RoleSelectionProps {
  onRoleSelect: (role: 'donor' | 'recipient') => void;
  onBack: () => void;
}

const RoleSelection: React.FC<RoleSelectionProps> = ({ onRoleSelect, onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-6">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <Button 
            variant="ghost" 
            onClick={onBack}
            className="mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-4xl font-bold mb-4">Choose Your Role</h1>
          <p className="text-xl text-muted-foreground">How would you like to contribute to our community?</p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Donor Card */}
          <Card className="relative overflow-hidden group hover:shadow-warm transition-smooth cursor-pointer" onClick={() => onRoleSelect('donor')}>
            <div className="absolute inset-0 bg-gradient-warm opacity-0 group-hover:opacity-10 transition-smooth" />
            <CardHeader className="text-center pb-4">
              <div className="mx-auto p-4 bg-gradient-warm rounded-full mb-4 w-16 h-16 flex items-center justify-center shadow-warm">
                <Heart className="w-8 h-8 text-accent-foreground" />
              </div>
              <CardTitle className="text-2xl">I Want to Donate</CardTitle>
              <CardDescription className="text-base">Share your abundance with the community</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-sm">Schedule food drop-offs</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-sm">Find nearby smart fridges</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-sm">Track your community impact</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-sm">Earn impact points</span>
                </div>
              </div>
              <Button variant="warm" className="w-full mt-6" onClick={() => onRoleSelect('donor')}>
                Join as Donor
              </Button>
            </CardContent>
          </Card>

          {/* Recipient Card */}
          <Card className="relative overflow-hidden group hover:shadow-glow transition-smooth cursor-pointer" onClick={() => onRoleSelect('recipient')}>
            <div className="absolute inset-0 bg-gradient-primary opacity-0 group-hover:opacity-10 transition-smooth" />
            <CardHeader className="text-center pb-4">
              <div className="mx-auto p-4 bg-gradient-primary rounded-full mb-4 w-16 h-16 flex items-center justify-center shadow-glow">
                <HandHeart className="w-8 h-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl">I Need Support</CardTitle>
              <CardDescription className="text-base">Access fresh food from your community</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-sm">Browse available fresh food</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-sm">Reserve items with time-limited QR</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-sm">Get nutrition tips & advice</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  <span className="text-sm">Verified through UAE Pass</span>
                </div>
              </div>
              <Button variant="hero" className="w-full mt-6" onClick={() => onRoleSelect('recipient')}>
                Join as Recipient
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-12">
          <p className="text-sm text-muted-foreground">
            You can change your role anytime in your profile settings
          </p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Upload, FileText, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from "@/hooks/use-toast";

interface RegistrationData {
  managerEmail: string;
  income: string;
  uaeId: string;
  fullName: string;
  salaryFile?: File;
}

const RecipientRegistration: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState<RegistrationData>({
    managerEmail: '',
    income: '',
    uaeId: '',
    fullName: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof RegistrationData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        toast({
          title: "Invalid file type",
          description: "Please upload a PDF file only.",
          variant: "destructive",
        });
        return;
      }
      if (file.size > 5 * 1024 * 1024) { // 5MB
        toast({
          title: "File too large",
          description: "Please upload a file smaller than 5MB.",
          variant: "destructive",
        });
        return;
      }
      setFormData(prev => ({ ...prev, salaryFile: file }));
    }
  };

  const validateForm = (): boolean => {
    if (!formData.managerEmail || !formData.income || !formData.uaeId || !formData.fullName) {
      toast({
        title: "Missing required fields",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.managerEmail)) {
      toast({
        title: "Invalid email",
        description: "Please enter a valid manager email address.",
        variant: "destructive",
      });
      return false;
    }

    // UAE ID validation (should be 15 digits)
    if (!/^\d{15}$/.test(formData.uaeId)) {
      toast({
        title: "Invalid UAE ID",
        description: "UAE ID must be exactly 15 digits.",
        variant: "destructive",
      });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    
    try {
      // Simulate API submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Registration submitted successfully!",
        description: "Your application is being reviewed. You'll hear back within 2-3 business days.",
      });
      
      // Navigate to recipient dashboard
      navigate('/recipient/dashboard');
    } catch (error) {
      toast({
        title: "Submission failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle p-6">
      <div className="max-w-2xl mx-auto">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <Card className="shadow-soft">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Complete Your Registration</CardTitle>
            <CardDescription>
              Please provide the following information to verify your eligibility
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Full Name */}
              <div className="space-y-2">
                <Label htmlFor="fullName">
                  Full Name (as on Emirates ID) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => handleInputChange('fullName', e.target.value)}
                  placeholder="Enter your full name as shown on Emirates ID"
                  required
                />
              </div>

              {/* UAE ID */}
              <div className="space-y-2">
                <Label htmlFor="uaeId">
                  UAE Emirates ID <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="uaeId"
                  type="text"
                  value={formData.uaeId}
                  onChange={(e) => handleInputChange('uaeId', e.target.value)}
                  placeholder="Enter 15-digit Emirates ID number"
                  maxLength={15}
                  required
                />
              </div>

              {/* Manager Email */}
              <div className="space-y-2">
                <Label htmlFor="managerEmail">
                  Manager Contact Email <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="managerEmail"
                  type="email"
                  value={formData.managerEmail}
                  onChange={(e) => handleInputChange('managerEmail', e.target.value)}
                  placeholder="Enter your manager's email address"
                  required
                />
              </div>

              {/* Income */}
              <div className="space-y-2">
                <Label htmlFor="income">
                  Monthly Income (AED) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="income"
                  type="number"
                  value={formData.income}
                  onChange={(e) => handleInputChange('income', e.target.value)}
                  placeholder="Enter your monthly income in AED"
                  min="0"
                  required
                />
              </div>

              {/* Salary Certificate Upload */}
              <div className="space-y-2">
                <Label htmlFor="salaryFile">
                  Salary Certificate (Optional)
                </Label>
                <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                  <input
                    id="salaryFile"
                    type="file"
                    accept=".pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <label htmlFor="salaryFile" className="cursor-pointer">
                    <div className="flex flex-col items-center gap-2">
                      {formData.salaryFile ? (
                        <>
                          <CheckCircle className="w-8 h-8 text-success" />
                          <p className="text-sm font-medium">{formData.salaryFile.name}</p>
                          <p className="text-xs text-muted-foreground">
                            Click to replace file
                          </p>
                        </>
                      ) : (
                        <>
                          <Upload className="w-8 h-8 text-muted-foreground" />
                          <p className="text-sm font-medium">Upload Salary Certificate</p>
                          <p className="text-xs text-muted-foreground">
                            PDF only, max 5MB
                          </p>
                        </>
                      )}
                    </div>
                  </label>
                </div>
              </div>

              {/* Privacy Notice */}
              <div className="bg-muted p-4 rounded-lg">
                <div className="flex items-start gap-2">
                  <FileText className="w-5 h-5 text-primary mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium mb-1">Privacy Notice</p>
                    <p className="text-muted-foreground">
                      Your information will be kept confidential and used only for verification purposes. 
                      We may contact your manager to verify employment status.
                    </p>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => navigate('/')}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  variant="hero"
                  disabled={isSubmitting}
                  className="flex-1"
                >
                  {isSubmitting ? 'Submitting...' : 'Complete Registration'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default RecipientRegistration;
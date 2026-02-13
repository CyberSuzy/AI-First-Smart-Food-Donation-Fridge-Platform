import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/use-toast';
import { ArrowLeft, Upload, FileText, DollarSign, Contact, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface VerificationData {
  uaeIdNumber: string;
  income: string;
  managerName: string;
  managerPhone: string;
  managerEmail: string;
  companyName: string;
  salaryPdf?: File;
}

const RecipientVerification: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [formData, setFormData] = useState<VerificationData>({
    uaeIdNumber: '',
    income: '',
    managerName: '',
    managerPhone: '',
    managerEmail: '',
    companyName: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof VerificationData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type !== 'application/pdf') {
        toast({
          title: "Invalid File Type",
          description: "Please upload a PDF file only.",
          variant: "destructive"
        });
        return;
      }
      
      if (file.size > 10 * 1024 * 1024) { // 10MB limit
        toast({
          title: "File Too Large",
          description: "Please upload a file smaller than 10MB.",
          variant: "destructive"
        });
        return;
      }
      
      setFormData(prev => ({ ...prev, salaryPdf: file }));
      toast({
        title: "File Uploaded",
        description: `${file.name} uploaded successfully.`
      });
    }
  };

  const validateForm = (): boolean => {
    const { uaeIdNumber, income, managerName, managerPhone, managerEmail, companyName } = formData;
    
    if (!uaeIdNumber.trim()) {
      toast({
        title: "UAE ID Required",
        description: "Please enter your UAE ID number.",
        variant: "destructive"
      });
      return false;
    }
    
    if (uaeIdNumber.length !== 15) {
      toast({
        title: "Invalid UAE ID",
        description: "UAE ID should be 15 digits long.",
        variant: "destructive"
      });
      return false;
    }
    
    if (!income.trim()) {
      toast({
        title: "Income Required",
        description: "Please enter your monthly income.",
        variant: "destructive"
      });
      return false;
    }
    
    if (isNaN(Number(income)) || Number(income) <= 0) {
      toast({
        title: "Invalid Income",
        description: "Please enter a valid income amount.",
        variant: "destructive"
      });
      return false;
    }
    
    if (!managerName.trim() || !managerPhone.trim() || !managerEmail.trim() || !companyName.trim()) {
      toast({
        title: "Manager Contact Required",
        description: "Please fill in all manager contact details.",
        variant: "destructive"
      });
      return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(managerEmail)) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid manager email address.",
        variant: "destructive"
      });
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast({
        title: "Verification Submitted",
        description: "Your verification documents have been submitted for review. You'll be notified within 24-48 hours."
      });
      setIsSubmitting(false);
      navigate('/');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate(-1)}
            className="mb-4 -ml-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-3xl font-bold mb-2">Account Verification</h1>
          <p className="text-muted-foreground">
            Complete your verification to access community food resources. All information is kept confidential and secure.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* UAE ID Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" />
                UAE ID Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="uaeId" className="text-sm font-medium flex items-center gap-1">
                  UAE ID Card Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="uaeId"
                  type="text"
                  placeholder="784-XXXX-XXXXXXX-X"
                  value={formData.uaeIdNumber}
                  onChange={(e) => {
                    // Only allow numbers and format
                    const value = e.target.value.replace(/\D/g, '');
                    if (value.length <= 15) {
                      handleInputChange('uaeIdNumber', value);
                    }
                  }}
                  maxLength={15}
                  className="mt-1"
                  required
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Enter your 15-digit UAE ID number (numbers only)
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Income Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-primary" />
                Income Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="income" className="text-sm font-medium flex items-center gap-1">
                  Monthly Income (AED) <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="income"
                  type="number"
                  placeholder="5000"
                  value={formData.income}
                  onChange={(e) => handleInputChange('income', e.target.value)}
                  className="mt-1"
                  min="0"
                  required
                />
              </div>

              <div>
                <Label htmlFor="salaryPdf" className="text-sm font-medium">
                  Certified Salary Certificate (PDF) - Optional
                </Label>
                <div className="mt-1 border-2 border-dashed border-muted rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                  <input
                    id="salaryPdf"
                    type="file"
                    accept=".pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <Label htmlFor="salaryPdf" className="cursor-pointer">
                    <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      {formData.salaryPdf ? (
                        <span className="text-primary font-medium">{formData.salaryPdf.name}</span>
                      ) : (
                        <>Click to upload or drag and drop<br />PDF files only (max 10MB)</>
                      )}
                    </p>
                  </Label>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Upload a certified salary certificate from your employer (optional but helps with verification)
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Manager Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Contact className="w-5 h-5 text-primary" />
                Manager Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="companyName" className="text-sm font-medium flex items-center gap-1">
                  Company Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="companyName"
                  type="text"
                  placeholder="ABC Company LLC"
                  value={formData.companyName}
                  onChange={(e) => handleInputChange('companyName', e.target.value)}
                  className="mt-1"
                  required
                />
              </div>

              <div>
                <Label htmlFor="managerName" className="text-sm font-medium flex items-center gap-1">
                  Manager/HR Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="managerName"
                  type="text"
                  placeholder="Ahmed Al Mansouri"
                  value={formData.managerName}
                  onChange={(e) => handleInputChange('managerName', e.target.value)}
                  className="mt-1"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="managerPhone" className="text-sm font-medium flex items-center gap-1">
                    Manager Phone <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="managerPhone"
                    type="tel"
                    placeholder="+971 50 123 4567"
                    value={formData.managerPhone}
                    onChange={(e) => handleInputChange('managerPhone', e.target.value)}
                    className="mt-1"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="managerEmail" className="text-sm font-medium flex items-center gap-1">
                    Manager Email <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="managerEmail"
                    type="email"
                    placeholder="manager@company.com"
                    value={formData.managerEmail}
                    onChange={(e) => handleInputChange('managerEmail', e.target.value)}
                    className="mt-1"
                    required
                  />
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                We may contact your manager to verify your employment status and income information.
              </p>
            </CardContent>
          </Card>

          {/* Privacy Notice */}
          <Card className="bg-muted/50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-primary mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium mb-1">Privacy & Security</p>
                  <p className="text-muted-foreground">
                    All personal information is encrypted and stored securely. We only use this information to verify your eligibility for community food assistance programs in accordance with UAE regulations.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(-1)}
              className="sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 sm:flex-none"
            >
              {isSubmitting ? 'Submitting...' : 'Submit for Verification'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RecipientVerification;
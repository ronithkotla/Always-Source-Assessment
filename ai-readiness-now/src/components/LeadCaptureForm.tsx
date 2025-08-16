import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { ToastProvider, ToastViewport } from "@/components/ui/toast"


interface FormData {
  fullName: string;
  businessEmail: string;
  phoneNumber: string;
  companyName: string;
  companySize: string;
}

export const LeadCaptureForm = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    businessEmail: "",
    phoneNumber: "",
    companyName: "",
    companySize: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSelectChange = (value: string) => {
    setFormData(prev => ({ ...prev, companySize: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    const requiredFields: (keyof FormData)[] = [
      'fullName', 'businessEmail', 'phoneNumber', 'companyName', 'companySize'
    ];
    
    const missingFields = requiredFields.filter(field => !formData[field]);
    
    if (missingFields.length > 0) {
      toast({
        title: "Please fill in all required fields",
        description: "All fields are required to complete your assessment request.",
        variant: "destructive",
      });
      return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.businessEmail)) {
      toast({
        title: "Invalid email address",
        description: "Please enter a valid business email address.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast({
        title: "Assessment Request Submitted!",
        description: "We'll contact you within 24 hours to schedule your AI readiness assessment.",
      });
      
      // Reset form
      setFormData({
        fullName: "",
        businessEmail: "",
        phoneNumber: "",
        companyName: "",
        companySize: ""
      });
      
    } catch (error) {
      toast({
        title: "Submission failed",
        description: "Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-secondary/50 via-background to-tech-blue-light/10 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5"></div>
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-tech rounded-full opacity-10 blur-3xl"></div>
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-accent rounded-full opacity-10 blur-3xl"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto">
          <Card className="shadow-strong bg-gradient-card border border-primary/10 hover:border-primary/20 transition-all duration-500 animate-scale-in backdrop-blur-sm relative overflow-hidden">
            <div className="relative z-10">
              <CardHeader className="text-center space-y-6 pb-8">
                <div className="mx-auto w-16 h-16 bg-gradient-tech rounded-full flex items-center justify-center mb-4 shadow-accent">
                  <svg className="w-8 h-8 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                
                <CardTitle className="text-4xl md:text-5xl font-bold text-primary leading-tight">
                  Start Your{" "}
                  <span className="bg-gradient-tech bg-clip-text text-transparent">
                    AI Transformation
                  </span>
                </CardTitle>
                
                <CardDescription className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Fill out this form to receive your comprehensive AI readiness assessment and unlock your organization's potential
                </CardDescription>
              </CardHeader>
              
              <CardContent className="px-8 pb-8">
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="fullName" className="text-base font-semibold flex items-center gap-2">
                        Full Name <span className="text-destructive text-lg">*</span>
                      </Label>
                      <div className="relative group">
                        <Input
                          id="fullName"
                          type="text"
                          value={formData.fullName}
                          onChange={handleInputChange('fullName')}
                          className="h-14 text-base px-4 border border-border/50 focus:border-primary/50 hover:border-primary/30 transition-all duration-300 bg-background/50 backdrop-blur-sm"
                          placeholder="Enter your full name"
                          required
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none -z-10"></div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="businessEmail" className="text-base font-semibold flex items-center gap-2">
                        Business Email <span className="text-destructive text-lg">*</span>
                      </Label>
                      <div className="relative group">
                        <Input
                          id="businessEmail"
                          type="email"
                          value={formData.businessEmail}
                          onChange={handleInputChange('businessEmail')}
                          className="h-14 text-base px-4 border border-border/50 focus:border-primary/50 hover:border-primary/30 transition-all duration-300 bg-background/50 backdrop-blur-sm"
                          placeholder="your.email@company.com"
                          required
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none -z-10"></div>
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label htmlFor="phoneNumber" className="text-base font-semibold flex items-center gap-2">
                        Phone Number <span className="text-destructive text-lg">*</span>
                      </Label>
                      <div className="relative group">
                        <Input
                          id="phoneNumber"
                          type="tel"
                          value={formData.phoneNumber}
                          onChange={handleInputChange('phoneNumber')}
                          className="h-14 text-base px-4 border border-border/50 focus:border-primary/50 hover:border-primary/30 transition-all duration-300 bg-background/50 backdrop-blur-sm"
                          placeholder="+1 (555) 123-4567"
                          required
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none -z-10"></div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="companyName" className="text-base font-semibold flex items-center gap-2">
                        Company Name <span className="text-destructive text-lg">*</span>
                      </Label>
                      <div className="relative group">
                        <Input
                          id="companyName"
                          type="text"
                          value={formData.companyName}
                          onChange={handleInputChange('companyName')}
                          className="h-14 text-base px-4 border border-border/50 focus:border-primary/50 hover:border-primary/30 transition-all duration-300 bg-background/50 backdrop-blur-sm"
                          placeholder="Your company name"
                          required
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none -z-10"></div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="companySize" className="text-base font-semibold flex items-center gap-2">
                      Company Size <span className="text-destructive text-lg">*</span>
                    </Label>
                    <div className="relative group">
                      <Select value={formData.companySize} onValueChange={handleSelectChange}>
                        <SelectTrigger className="h-14 text-base border border-border/50 focus:border-primary/50 hover:border-primary/30 transition-all duration-300 bg-background/50 backdrop-blur-sm">
                          <SelectValue placeholder="Select your company size" />
                        </SelectTrigger>
                        <SelectContent className="bg-card/95 backdrop-blur-sm border border-border/50">
                          <SelectItem value="1-10" className="text-base py-3">1-10 employees</SelectItem>
                          <SelectItem value="11-50" className="text-base py-3">11-50 employees</SelectItem>
                          <SelectItem value="51-200" className="text-base py-3">51-200 employees</SelectItem>
                          <SelectItem value="201-1000" className="text-base py-3">201-1,000 employees</SelectItem>
                          <SelectItem value="1000+" className="text-base py-3">1,000+ employees</SelectItem>
                        </SelectContent>
                      </Select>
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none -z-10"></div>
                    </div>
                  </div>

                  <div className="pt-8 space-y-4">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full relative overflow-hidden group"
                      disabled={isSubmitting}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <span className="relative z-10">
                        {isSubmitting ? "Submitting Your Assessment..." : "Get My AI Assessment"}
                      </span>
                      {!isSubmitting && (
                        <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      )}
                    </Button>
                    
                    <p className="text-center text-sm text-muted-foreground">
                      We'll contact you within 24 hours to schedule your assessment
                    </p>
                  </div>
                </form>
              </CardContent>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
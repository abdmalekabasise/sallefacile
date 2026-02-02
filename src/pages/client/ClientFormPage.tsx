import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock form data - will come from backend later
const mockForm = {
  id: "1",
  name: "Account Opening Form",
  businessName: "Bank Al-Masar",
  description: "Please fill out this form while waiting. Your data will be ready when it's your turn.",
  fields: [
    { id: "1", label: "Full Name", placeholder: "Enter your full name", type: "text", required: true, section: "Personal Information" },
    { id: "2", label: "National ID (CIN)", placeholder: "e.g., AB123456", type: "text", required: true, section: "Personal Information" },
    { id: "3", label: "Date of Birth", placeholder: "", type: "date", required: true, section: "Personal Information" },
    { id: "4", label: "Phone Number", placeholder: "+212 6XX XXX XXX", type: "tel", required: true, section: "Contact" },
    { id: "5", label: "Email", placeholder: "your@email.com", type: "email", required: false, section: "Contact" },
    { id: "6", label: "Account Type", placeholder: "Select account type", type: "select", required: true, section: "Account Details", options: ["Savings", "Checking", "Business"] },
  ],
};

interface FormData {
  [key: string]: string;
}

export default function ClientFormPage() {
  const [ticketNumber, setTicketNumber] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<FormData>({});
  const [errors, setErrors] = useState<FormData>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleStartForm = () => {
    if (ticketNumber.trim()) {
      setShowForm(true);
    }
  };

  const validateField = (field: typeof mockForm.fields[0], value: string) => {
    if (field.required && !value.trim()) {
      return `${field.label} is required`;
    }
    if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return "Please enter a valid email";
    }
    if (field.type === "tel" && value && !/^[+]?[\d\s-]{8,}$/.test(value)) {
      return "Please enter a valid phone number";
    }
    return "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate all fields
    const newErrors: FormData = {};
    mockForm.fields.forEach((field) => {
      const error = validateField(field, formData[field.id] || "");
      if (error) newErrors[field.id] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const updateField = (fieldId: string, value: string) => {
    setFormData({ ...formData, [fieldId]: value });
    if (errors[fieldId]) {
      setErrors({ ...errors, [fieldId]: "" });
    }
  };

  // Group fields by section
  const sections = mockForm.fields.reduce((acc, field) => {
    if (!acc[field.section]) acc[field.section] = [];
    acc[field.section].push(field);
    return acc;
  }, {} as Record<string, typeof mockForm.fields>);

  // Success state
  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-success/10 via-background to-primary/5 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center border-0 shadow-xl">
          <CardContent className="pt-12 pb-8">
            <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Form Submitted!</h1>
            <p className="text-muted-foreground mb-6">
              Your information is ready. Please wait for your ticket number to be called.
            </p>
            <div className="p-4 rounded-xl bg-primary text-primary-foreground">
              <p className="text-sm opacity-80">Your Ticket</p>
              <p className="text-3xl font-bold">{ticketNumber}</p>
            </div>
            <p className="text-sm text-muted-foreground mt-6">
              You can close this page now.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Ticket entry state
  if (!showForm) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-0 shadow-xl">
          <CardHeader className="text-center pb-2">
            <div className="w-14 h-14 rounded-xl bg-primary flex items-center justify-center mx-auto mb-4">
              <span className="text-primary-foreground font-bold text-2xl font-arabic">م</span>
            </div>
            <CardTitle className="text-xl">{mockForm.businessName}</CardTitle>
            <CardDescription className="text-base mt-2">{mockForm.name}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-center text-muted-foreground">
              {mockForm.description}
            </p>
            <div className="space-y-2">
              <Label htmlFor="ticket">Your Ticket Number</Label>
              <Input
                id="ticket"
                placeholder="e.g., A-042"
                value={ticketNumber}
                onChange={(e) => setTicketNumber(e.target.value.toUpperCase())}
                className="text-center text-2xl font-mono h-14"
              />
            </div>
            <Button
              onClick={handleStartForm}
              className="w-full h-12"
              disabled={!ticketNumber.trim()}
            >
              Start Form
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Form state
  return (
    <div className="min-h-screen bg-background pb-8">
      {/* Header */}
      <div className="sticky top-0 z-10 glass border-b">
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{mockForm.businessName}</p>
              <h1 className="text-lg font-semibold text-foreground">{mockForm.name}</h1>
            </div>
            <div className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium">
              {ticketNumber}
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-4 space-y-6">
        {Object.entries(sections).map(([sectionName, sectionFields]) => (
          <div key={sectionName}>
            <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-3">
              {sectionName}
            </h2>
            <Card>
              <CardContent className="p-4 space-y-4">
                {sectionFields.map((field) => (
                  <div key={field.id} className="space-y-2">
                    <Label htmlFor={field.id} className="flex items-center gap-1">
                      {field.label}
                      {field.required && <span className="text-destructive">*</span>}
                    </Label>
                    {field.type === "select" ? (
                      <select
                        id={field.id}
                        value={formData[field.id] || ""}
                        onChange={(e) => updateField(field.id, e.target.value)}
                        className={cn(
                          "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                          errors[field.id] && "border-destructive"
                        )}
                      >
                        <option value="">Select...</option>
                        {field.options?.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    ) : (
                      <Input
                        id={field.id}
                        type={field.type}
                        placeholder={field.placeholder}
                        value={formData[field.id] || ""}
                        onChange={(e) => updateField(field.id, e.target.value)}
                        className={cn(errors[field.id] && "border-destructive")}
                      />
                    )}
                    {errors[field.id] && (
                      <p className="text-sm text-destructive flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {errors[field.id]}
                      </p>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        ))}

        <Button type="submit" className="w-full h-12" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin mr-2" />
              Submitting...
            </>
          ) : (
            "Submit Form"
          )}
        </Button>
      </form>
    </div>
  );
}

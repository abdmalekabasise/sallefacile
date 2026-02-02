import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  Users, 
  Shield, 
  QrCode, 
  Copy, 
  Clock,
  ArrowRight,
  CheckCircle2,
  Smartphone,
  Monitor
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Smart Form Builder",
    titleAr: "منشئ النماذج الذكي",
    description: "Create professional forms with business presets like ID, RIB, IBAN in seconds.",
  },
  {
    icon: QrCode,
    title: "QR Code Access",
    titleAr: "وصول عبر رمز QR",
    description: "Clients scan and fill forms on their phones while waiting.",
  },
  {
    icon: Copy,
    title: "One-Click Copy",
    titleAr: "نسخ بنقرة واحدة",
    description: "Employees copy any field instantly. No retyping, no errors.",
  },
  {
    icon: Shield,
    title: "Secure by Design",
    titleAr: "آمن بالتصميم",
    description: "Data isolation, auto-deletion, and enterprise-grade security.",
  },
  {
    icon: Users,
    title: "Multi-Tenant",
    titleAr: "متعدد المستأجرين",
    description: "Perfect for banks, clinics, agencies, and government offices.",
  },
  {
    icon: Clock,
    title: "Save Hours Daily",
    titleAr: "وفر ساعات يومياً",
    description: "Eliminate manual data entry and reduce client wait times.",
  },
];

const steps = [
  {
    number: "1",
    title: "Create Your Form",
    description: "Use our smart builder with business-ready field presets",
    icon: FileText,
  },
  {
    number: "2",
    title: "Share QR Code",
    description: "Print and display in your waiting area",
    icon: QrCode,
  },
  {
    number: "3",
    title: "Clients Fill Forms",
    description: "They complete forms on their phones while waiting",
    icon: Smartphone,
  },
  {
    number: "4",
    title: "Copy & Serve",
    description: "One-click copy each field at your counter",
    icon: Monitor,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">م</span>
            </div>
            <div>
              <span className="font-bold text-xl text-foreground">Masar</span>
              <span className="text-muted-foreground text-sm ml-2 font-arabic">مسار</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm mb-6">
              <Shield className="w-4 h-4" />
              Enterprise-grade security for sensitive data
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Stop Retyping.
              <br />
              <span className="text-gradient">Start Copying.</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Clients fill smart forms on their phones. Employees copy data with one click. 
              Perfect for banks, clinics, and service offices.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" className="gap-2 w-full sm:w-auto">
                  Start Free Trial
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/demo">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  See Demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Four simple steps to transform your waiting room experience
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center mb-4">
                    <step.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div className="absolute -top-2 -left-2 w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold text-sm">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {step.description}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] border-t-2 border-dashed border-border" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Everything You Need
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Built for businesses that handle sensitive client information daily
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group p-6 rounded-xl border bg-card card-hover"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground font-arabic mb-2">
                  {feature.titleAr}
                </p>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Built For Your Industry
            </h2>
            <p className="text-primary-foreground/80 text-lg">
              Trusted by organizations that value efficiency and security
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Banks & Finance", icon: "🏦" },
              { name: "Healthcare & Clinics", icon: "🏥" },
              { name: "Government Offices", icon: "🏛️" },
              { name: "Service Agencies", icon: "🏢" },
            ].map((industry) => (
              <div
                key={industry.name}
                className="p-6 rounded-xl bg-primary-foreground/10 backdrop-blur-sm text-center"
              >
                <div className="text-4xl mb-3">{industry.icon}</div>
                <h3 className="font-semibold">{industry.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center p-12 rounded-2xl bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Workflow?
            </h2>
            <p className="text-primary-foreground/90 mb-8 text-lg">
              Join hundreds of businesses that have eliminated manual data entry
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" variant="secondary" className="gap-2 w-full sm:w-auto">
                  Start Free Trial
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="mt-8 flex items-center justify-center gap-6 text-sm text-primary-foreground/80">
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                No credit card required
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                14-day free trial
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold">م</span>
              </div>
              <span className="font-bold text-foreground">Masar</span>
              <span className="text-muted-foreground font-arabic">مسار</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 Masar. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <Link to="/privacy" className="hover:text-foreground transition-colors">
                Privacy
              </Link>
              <Link to="/terms" className="hover:text-foreground transition-colors">
                Terms
              </Link>
              <Link to="/contact" className="hover:text-foreground transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

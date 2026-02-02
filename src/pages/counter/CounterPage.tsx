import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Copy,
  Check,
  ChevronRight,
  CheckCircle2,
  Users,
  Clock,
  ArrowLeft,
  RefreshCw,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

// Mock submission data
const mockQueue = [
  { id: "1", ticket: "A-042", form: "Account Opening", time: "2 min ago", status: "waiting" },
  { id: "2", ticket: "A-041", form: "Loan Application", time: "5 min ago", status: "waiting" },
  { id: "3", ticket: "A-040", form: "ID Verification", time: "8 min ago", status: "waiting" },
];

const mockCurrentClient = {
  id: "current",
  ticket: "A-039",
  form: "Account Opening Form",
  submittedAt: "12 min ago",
  sections: [
    {
      name: "Personal Information",
      fields: [
        { label: "Full Name", value: "Ahmed Benali" },
        { label: "National ID (CIN)", value: "AB123456" },
        { label: "Date of Birth", value: "1985-03-15" },
      ],
    },
    {
      name: "Contact",
      fields: [
        { label: "Phone Number", value: "+212 612 345 678" },
        { label: "Email", value: "ahmed.benali@email.com" },
      ],
    },
    {
      name: "Account Details",
      fields: [
        { label: "Account Type", value: "Savings" },
      ],
    },
  ],
};

export default function CounterPage() {
  const [currentClient, setCurrentClient] = useState(mockCurrentClient);
  const [queue, setQueue] = useState(mockQueue);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (value: string, fieldLabel: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(fieldLabel);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleNextClient = () => {
    if (queue.length > 0) {
      const next = queue[0];
      setQueue(queue.slice(1));
      // In real app, would fetch next client data
      setCurrentClient({
        ...mockCurrentClient,
        ticket: next.ticket,
        form: next.form,
      });
    }
  };

  const handleMarkDone = () => {
    // In real app, would update submission status
    handleNextClient();
  };

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="sticky top-0 z-10 glass border-b">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold font-arabic text-sm">م</span>
              </div>
              <div>
                <p className="font-semibold text-foreground">Counter View</p>
                <p className="text-xs text-muted-foreground">Bank Al-Masar</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Users className="w-4 h-4" />
              <span>{queue.length} waiting</span>
            </div>
            <Button variant="outline" size="sm" className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Main client data */}
          <div className="lg:col-span-8 space-y-6">
            {currentClient ? (
              <>
                {/* Current client header */}
                <Card className="border-primary/20 bg-primary/5">
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl bg-primary flex items-center justify-center">
                          <span className="text-2xl font-bold text-primary-foreground">{currentClient.ticket}</span>
                        </div>
                        <div>
                          <p className="text-lg font-semibold text-foreground">{currentClient.form}</p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Submitted {currentClient.submittedAt}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-primary border-primary w-fit">
                        Now Serving
                      </Badge>
                    </div>
                  </CardContent>
                </Card>

                {/* Client data sections */}
                {currentClient.sections.map((section) => (
                  <Card key={section.name}>
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base text-muted-foreground uppercase tracking-wide">
                        {section.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-1">
                      {section.fields.map((field) => (
                        <div
                          key={field.label}
                          className="group flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                        >
                          <div>
                            <p className="text-sm text-muted-foreground">{field.label}</p>
                            <p className="text-lg font-medium text-foreground">{field.value}</p>
                          </div>
                          <Button
                            variant="outline"
                            size="sm"
                            className={cn(
                              "gap-2 transition-all",
                              copiedField === field.label
                                ? "bg-success text-success-foreground border-success"
                                : "opacity-0 group-hover:opacity-100"
                            )}
                            onClick={() => copyToClipboard(field.value, field.label)}
                          >
                            {copiedField === field.label ? (
                              <>
                                <Check className="w-4 h-4" />
                                Copied!
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4" />
                                Copy
                              </>
                            )}
                          </Button>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                ))}

                {/* Actions */}
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    className="flex-1 h-12"
                    onClick={handleNextClient}
                  >
                    Skip to Next
                  </Button>
                  <Button
                    className="flex-1 h-12 gap-2"
                    onClick={handleMarkDone}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Mark as Done
                  </Button>
                </div>
              </>
            ) : (
              <Card className="p-12">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h2 className="text-xl font-semibold text-foreground mb-2">No Client Selected</h2>
                  <p className="text-muted-foreground mb-6">
                    Click "Next Client" to serve the next person in queue
                  </p>
                  <Button onClick={handleNextClient} disabled={queue.length === 0}>
                    Next Client
                  </Button>
                </div>
              </Card>
            )}
          </div>

          {/* Queue sidebar */}
          <div className="lg:col-span-4">
            <Card className="sticky top-24">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Queue</CardTitle>
                  <Badge variant="secondary">{queue.length} waiting</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {queue.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-success" />
                    <p>Queue is empty</p>
                  </div>
                ) : (
                  queue.map((item, index) => (
                    <div
                      key={item.id}
                      className={cn(
                        "flex items-center justify-between p-3 rounded-lg border transition-colors",
                        index === 0 ? "border-primary/30 bg-primary/5" : "border-border hover:bg-muted/50"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold",
                          index === 0 ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        )}>
                          {item.ticket}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{item.form}</p>
                          <p className="text-xs text-muted-foreground">{item.time}</p>
                        </div>
                      </div>
                      {index === 0 && (
                        <ChevronRight className="w-4 h-4 text-primary" />
                      )}
                    </div>
                  ))
                )}

                {queue.length > 0 && (
                  <Button
                    variant="outline"
                    className="w-full mt-4"
                    onClick={handleNextClient}
                  >
                    Call Next
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

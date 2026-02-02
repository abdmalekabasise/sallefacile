import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  FileText,
  Users,
  Clock,
  TrendingUp,
  Plus,
  ArrowRight,
  QrCode,
} from "lucide-react";

const stats = [
  {
    name: "Active Forms",
    value: "12",
    change: "+2 this week",
    icon: FileText,
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    name: "Today's Submissions",
    value: "47",
    change: "+12% from yesterday",
    icon: QrCode,
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    name: "Clients Waiting",
    value: "8",
    change: "Avg wait: 4 min",
    icon: Clock,
    color: "text-success",
    bgColor: "bg-success/10",
  },
  {
    name: "Time Saved Today",
    value: "2.4h",
    change: "vs manual entry",
    icon: TrendingUp,
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
];

const recentForms = [
  { id: "1", name: "Account Opening", submissions: 156, status: "active" },
  { id: "2", name: "Loan Application", submissions: 89, status: "active" },
  { id: "3", name: "ID Verification", submissions: 234, status: "active" },
  { id: "4", name: "Wire Transfer", submissions: 67, status: "draft" },
];

const recentSubmissions = [
  { id: "1", ticket: "A-042", form: "Account Opening", time: "2 min ago", status: "waiting" },
  { id: "2", ticket: "A-041", form: "Loan Application", time: "5 min ago", status: "waiting" },
  { id: "3", ticket: "A-040", form: "ID Verification", time: "8 min ago", status: "called" },
  { id: "4", ticket: "A-039", form: "Account Opening", time: "12 min ago", status: "completed" },
];

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, Ahmed</p>
          </div>
          <Link to="/dashboard/forms/new">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Create Form
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Card key={stat.name}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-lg ${stat.bgColor} flex items-center justify-center`}>
                    <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.change}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Two column layout */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Forms */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Forms</CardTitle>
                <CardDescription>Your most used forms</CardDescription>
              </div>
              <Link to="/dashboard/forms">
                <Button variant="ghost" size="sm" className="gap-1">
                  View all <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentForms.map((form) => (
                  <div
                    key={form.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                        <FileText className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm text-foreground">{form.name}</p>
                        <p className="text-xs text-muted-foreground">{form.submissions} submissions</p>
                      </div>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        form.status === "active"
                          ? "bg-success/10 text-success"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {form.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Submissions */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recent Submissions</CardTitle>
                <CardDescription>Latest client submissions</CardDescription>
              </div>
              <Link to="/dashboard/submissions">
                <Button variant="ghost" size="sm" className="gap-1">
                  View all <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentSubmissions.map((sub) => (
                  <div
                    key={sub.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
                        <span className="text-xs font-bold text-accent">{sub.ticket}</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm text-foreground">{sub.form}</p>
                        <p className="text-xs text-muted-foreground">{sub.time}</p>
                      </div>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        sub.status === "waiting"
                          ? "bg-accent/10 text-accent"
                          : sub.status === "called"
                          ? "bg-primary/10 text-primary"
                          : "bg-success/10 text-success"
                      }`}
                    >
                      {sub.status}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid sm:grid-cols-3 gap-4">
              <Link to="/dashboard/forms/new" className="block">
                <div className="p-4 rounded-lg border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 transition-colors text-center">
                  <Plus className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                  <p className="font-medium text-sm">Create New Form</p>
                </div>
              </Link>
              <Link to="/counter" className="block">
                <div className="p-4 rounded-lg border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 transition-colors text-center">
                  <Users className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                  <p className="font-medium text-sm">Open Counter View</p>
                </div>
              </Link>
              <Link to="/dashboard/team" className="block">
                <div className="p-4 rounded-lg border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 transition-colors text-center">
                  <Users className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                  <p className="font-medium text-sm">Invite Team Member</p>
                </div>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

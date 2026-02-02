import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  TrendingDown,
  Clock,
  Users,
  FileText,
  Calendar,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const submissionData = [
  { day: "Mon", submissions: 45 },
  { day: "Tue", submissions: 52 },
  { day: "Wed", submissions: 38 },
  { day: "Thu", submissions: 65 },
  { day: "Fri", submissions: 78 },
  { day: "Sat", submissions: 32 },
  { day: "Sun", submissions: 18 },
];

const formPerformance = [
  { name: "Account Opening", submissions: 156, avgTime: "4.2 min" },
  { name: "Loan Application", submissions: 89, avgTime: "8.5 min" },
  { name: "ID Verification", submissions: 234, avgTime: "2.1 min" },
  { name: "Wire Transfer", submissions: 67, avgTime: "5.8 min" },
];

const hourlyData = [
  { hour: "8AM", value: 12 },
  { hour: "9AM", value: 28 },
  { hour: "10AM", value: 45 },
  { hour: "11AM", value: 52 },
  { hour: "12PM", value: 38 },
  { hour: "1PM", value: 42 },
  { hour: "2PM", value: 55 },
  { hour: "3PM", value: 48 },
  { hour: "4PM", value: 35 },
  { hour: "5PM", value: 22 },
];

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
            <p className="text-muted-foreground">Track your form performance and usage</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Last 7 days</Button>
            <Button variant="ghost" size="sm">Last 30 days</Button>
            <Button variant="ghost" size="sm">Last 90 days</Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <div className="flex items-center gap-1 text-success text-sm">
                  <TrendingUp className="w-4 h-4" />
                  +12%
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-foreground">328</p>
                <p className="text-sm text-muted-foreground">Total Submissions</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-accent" />
                </div>
                <div className="flex items-center gap-1 text-success text-sm">
                  <TrendingDown className="w-4 h-4" />
                  -8%
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-foreground">4.2 min</p>
                <p className="text-sm text-muted-foreground">Avg. Wait Time</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                  <Users className="w-5 h-5 text-success" />
                </div>
                <div className="flex items-center gap-1 text-success text-sm">
                  <TrendingUp className="w-4 h-4" />
                  +5%
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-foreground">47</p>
                <p className="text-sm text-muted-foreground">Daily Average</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-chart-4/10 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-chart-4" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold text-foreground">16.4 hrs</p>
                <p className="text-sm text-muted-foreground">Time Saved This Week</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Weekly Submissions */}
          <Card>
            <CardHeader>
              <CardTitle>Weekly Submissions</CardTitle>
              <CardDescription>Form submissions over the past week</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={submissionData}>
                    <defs>
                      <linearGradient id="colorSubmissions" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="submissions"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorSubmissions)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Hourly Distribution */}
          <Card>
            <CardHeader>
              <CardTitle>Peak Hours</CardTitle>
              <CardDescription>Submission distribution by hour</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={hourlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="hour" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Bar dataKey="value" fill="hsl(var(--accent))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Form Performance Table */}
        <Card>
          <CardHeader>
            <CardTitle>Form Performance</CardTitle>
            <CardDescription>Submission counts and average completion times</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {formPerformance.map((form, index) => (
                <div key={form.name} className="flex items-center gap-4">
                  <div className="w-8 text-center text-sm font-medium text-muted-foreground">
                    #{index + 1}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-foreground">{form.name}</span>
                      <span className="text-sm text-muted-foreground">{form.submissions} submissions</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full"
                        style={{ width: `${(form.submissions / 234) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground w-20 text-right">
                    {form.avgTime}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

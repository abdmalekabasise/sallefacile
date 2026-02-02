import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  Filter,
  Eye,
  Copy,
  CheckCircle,
  Clock,
  Phone,
  MoreHorizontal,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const submissions = [
  {
    id: "1",
    ticket: "A-042",
    formName: "Account Opening",
    clientName: "Fatima Zahra",
    submittedAt: "2 min ago",
    status: "waiting",
  },
  {
    id: "2",
    ticket: "A-041",
    formName: "Loan Application",
    clientName: "Mohammed Alami",
    submittedAt: "5 min ago",
    status: "waiting",
  },
  {
    id: "3",
    ticket: "A-040",
    formName: "ID Verification",
    clientName: "Sara Bennani",
    submittedAt: "8 min ago",
    status: "called",
  },
  {
    id: "4",
    ticket: "A-039",
    formName: "Account Opening",
    clientName: "Youssef El Idrissi",
    submittedAt: "12 min ago",
    status: "completed",
  },
  {
    id: "5",
    ticket: "A-038",
    formName: "Wire Transfer",
    clientName: "Amina Tazi",
    submittedAt: "18 min ago",
    status: "completed",
  },
  {
    id: "6",
    ticket: "A-037",
    formName: "Loan Application",
    clientName: "Karim Ouazzani",
    submittedAt: "25 min ago",
    status: "completed",
  },
];

const statusConfig = {
  waiting: { label: "Waiting", color: "bg-accent/10 text-accent", icon: Clock },
  called: { label: "Called", color: "bg-primary/10 text-primary", icon: Phone },
  completed: { label: "Completed", color: "bg-success/10 text-success", icon: CheckCircle },
};

export default function SubmissionsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Submissions</h1>
            <p className="text-muted-foreground">View and manage all form submissions</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Filter
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">12</p>
                  <p className="text-sm text-muted-foreground">Waiting</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">3</p>
                  <p className="text-sm text-muted-foreground">Being Served</p>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-success" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">156</p>
                  <p className="text-sm text-muted-foreground">Completed Today</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search by ticket or client name..." className="pl-10" />
        </div>

        {/* Table */}
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ticket</TableHead>
                  <TableHead>Form</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Submitted</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {submissions.map((sub) => {
                  const status = statusConfig[sub.status as keyof typeof statusConfig];
                  const StatusIcon = status.icon;
                  return (
                    <TableRow key={sub.id}>
                      <TableCell>
                        <span className="font-mono font-medium text-foreground">{sub.ticket}</span>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{sub.formName}</TableCell>
                      <TableCell className="font-medium text-foreground">{sub.clientName}</TableCell>
                      <TableCell className="text-muted-foreground">{sub.submittedAt}</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full ${status.color}`}>
                          <StatusIcon className="w-3 h-3" />
                          {status.label}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="w-4 h-4 mr-2" /> View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Copy className="w-4 h-4 mr-2" /> Copy All Data
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Phone className="w-4 h-4 mr-2" /> Call Client
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <CheckCircle className="w-4 h-4 mr-2" /> Mark Complete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}

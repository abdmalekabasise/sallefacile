import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  FileText,
  MoreHorizontal,
  QrCode,
  Copy,
  Trash2,
  Edit,
  Eye,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const forms = [
  {
    id: "1",
    name: "Account Opening Form",
    description: "New customer account registration",
    fields: 12,
    submissions: 156,
    status: "active",
    lastModified: "2 hours ago",
  },
  {
    id: "2",
    name: "Loan Application",
    description: "Personal and business loan requests",
    fields: 18,
    submissions: 89,
    status: "active",
    lastModified: "1 day ago",
  },
  {
    id: "3",
    name: "ID Verification",
    description: "Identity document collection",
    fields: 6,
    submissions: 234,
    status: "active",
    lastModified: "3 days ago",
  },
  {
    id: "4",
    name: "Wire Transfer Request",
    description: "International money transfer form",
    fields: 14,
    submissions: 67,
    status: "draft",
    lastModified: "1 week ago",
  },
  {
    id: "5",
    name: "Insurance Claim",
    description: "Submit insurance claims",
    fields: 20,
    submissions: 45,
    status: "active",
    lastModified: "2 weeks ago",
  },
];

export default function FormsListPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Forms</h1>
            <p className="text-muted-foreground">Create and manage your client forms</p>
          </div>
          <Link to="/dashboard/forms/new">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Create Form
            </Button>
          </Link>
        </div>

        {/* Search and filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search forms..." className="pl-10" />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">All</Button>
            <Button variant="ghost" size="sm">Active</Button>
            <Button variant="ghost" size="sm">Draft</Button>
          </div>
        </div>

        {/* Forms Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {forms.map((form) => (
            <Card key={form.id} className="group card-hover">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Edit className="w-4 h-4 mr-2" /> Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Eye className="w-4 h-4 mr-2" /> Preview
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <QrCode className="w-4 h-4 mr-2" /> QR Code
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Copy className="w-4 h-4 mr-2" /> Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="w-4 h-4 mr-2" /> Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
                <CardTitle className="text-base mt-3">{form.name}</CardTitle>
                <CardDescription className="line-clamp-2">{form.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <span>{form.fields} fields</span>
                    <span>{form.submissions} submissions</span>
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
                <p className="text-xs text-muted-foreground mt-3">
                  Modified {form.lastModified}
                </p>
              </CardContent>
            </Card>
          ))}

          {/* Create new form card */}
          <Link to="/dashboard/forms/new">
            <Card className="h-full min-h-[200px] border-dashed hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer">
              <CardContent className="h-full flex flex-col items-center justify-center text-center p-6">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
                  <Plus className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="font-medium text-foreground">Create New Form</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Start from scratch or use a template
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}

import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Plus,
  Search,
  MoreHorizontal,
  Mail,
  Shield,
  User,
  Trash2,
  Edit,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const teamMembers = [
  {
    id: "1",
    name: "Ahmed Benali",
    email: "ahmed.benali@company.com",
    role: "admin",
    status: "active",
    countersServed: 245,
    initials: "AB",
  },
  {
    id: "2",
    name: "Fatima Zahra",
    email: "fatima.zahra@company.com",
    role: "employee",
    status: "active",
    countersServed: 189,
    initials: "FZ",
  },
  {
    id: "3",
    name: "Youssef El Idrissi",
    email: "youssef.idrissi@company.com",
    role: "employee",
    status: "active",
    countersServed: 156,
    initials: "YI",
  },
  {
    id: "4",
    name: "Sara Bennani",
    email: "sara.bennani@company.com",
    role: "employee",
    status: "inactive",
    countersServed: 78,
    initials: "SB",
  },
];

const roleConfig = {
  admin: { label: "Admin", color: "bg-primary/10 text-primary", icon: Shield },
  employee: { label: "Employee", color: "bg-muted text-muted-foreground", icon: User },
};

export default function TeamPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Team</h1>
            <p className="text-muted-foreground">Manage your team members and their access</p>
          </div>
          <Button className="gap-2">
            <Plus className="w-4 h-4" />
            Invite Member
          </Button>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search team members..." className="pl-10" />
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {teamMembers.map((member) => {
            const role = roleConfig[member.role as keyof typeof roleConfig];
            const RoleIcon = role.icon;
            return (
              <Card key={member.id} className="group">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarFallback className="bg-primary/10 text-primary font-medium">
                          {member.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-medium text-foreground">{member.name}</h3>
                        <p className="text-sm text-muted-foreground">{member.email}</p>
                      </div>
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
                          <Mail className="w-4 h-4 mr-2" /> Send Invite
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="w-4 h-4 mr-2" /> Remove
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full ${role.color}`}>
                      <RoleIcon className="w-3 h-3" />
                      {role.label}
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        member.status === "active"
                          ? "bg-success/10 text-success"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {member.status}
                    </span>
                  </div>

                  <div className="mt-4 pt-4 border-t border-border">
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">{member.countersServed}</span> clients served
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}

          {/* Invite card */}
          <Card className="border-dashed hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer">
            <CardContent className="h-full min-h-[200px] flex flex-col items-center justify-center text-center p-6">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-4">
                <Plus className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="font-medium text-foreground">Invite Team Member</p>
              <p className="text-sm text-muted-foreground mt-1">
                Add employees to your workspace
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}

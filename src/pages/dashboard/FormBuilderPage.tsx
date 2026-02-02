import { useState } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Plus,
  GripVertical,
  Trash2,
  Settings2,
  Eye,
  Save,
  ArrowLeft,
  User,
  CreditCard,
  Calendar,
  Phone,
  Mail,
  Hash,
  FileText,
  ChevronDown,
  ChevronUp,
  Type,
  Clock,
  Link2,
  DollarSign,
  List,
  ToggleLeft,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { QuickAddFieldDialog } from "@/components/form-builder/QuickAddFieldDialog";

// Field type presets for business use cases
const fieldPresets = [
  { id: "full_name", label: "Full Name", icon: User, type: "text" },
  { id: "national_id", label: "National ID (CIN)", icon: CreditCard, type: "text" },
  { id: "passport", label: "Passport Number", icon: CreditCard, type: "text" },
  { id: "date_of_birth", label: "Date of Birth", icon: Calendar, type: "date" },
  { id: "phone", label: "Phone Number", icon: Phone, type: "tel" },
  { id: "email", label: "Email", icon: Mail, type: "email" },
  { id: "rib", label: "RIB / IBAN", icon: CreditCard, type: "text" },
  { id: "account_number", label: "Account Number", icon: Hash, type: "text" },
  { id: "amount", label: "Amount", icon: CreditCard, type: "number" },
  { id: "reference", label: "Reference Number", icon: Hash, type: "text" },
  { id: "text", label: "Custom Text", icon: FileText, type: "text" },
  { id: "number", label: "Custom Number", icon: Hash, type: "number" },
  { id: "date", label: "Date", icon: Calendar, type: "date" },
  { id: "time", label: "Time", icon: Clock, type: "time" },
  { id: "datetime", label: "Date & Time", icon: Calendar, type: "datetime-local" },
  { id: "textarea", label: "Long Text", icon: FileText, type: "textarea" },
  { id: "url", label: "URL", icon: Link2, type: "url" },
  { id: "currency", label: "Currency", icon: DollarSign, type: "number" },
  { id: "dropdown", label: "Dropdown", icon: List, type: "select" },
  { id: "toggle", label: "Yes/No", icon: ToggleLeft, type: "checkbox" },
];

// Map custom field types to preset IDs
const fieldTypeToPresetId: Record<string, string> = {
  text: "text",
  textarea: "textarea",
  number: "number",
  email: "email",
  phone: "phone",
  date: "date",
  time: "time",
  datetime: "datetime",
  currency: "currency",
  url: "url",
  dropdown: "dropdown",
  toggle: "toggle",
};

interface FormField {
  id: string;
  presetId: string;
  label: string;
  placeholder: string;
  required: boolean;
  section: string;
  fieldType?: string;
}

const initialFields: FormField[] = [
  { id: "1", presetId: "full_name", label: "Full Name", placeholder: "Enter full name", required: true, section: "Personal Info" },
  { id: "2", presetId: "national_id", label: "National ID (CIN)", placeholder: "Enter CIN", required: true, section: "Personal Info" },
  { id: "3", presetId: "phone", label: "Phone Number", placeholder: "+212 6XX XXX XXX", required: true, section: "Contact" },
];

export default function FormBuilderPage() {
  const [formName, setFormName] = useState("Untitled Form");
  const [formDescription, setFormDescription] = useState("");
  const [fields, setFields] = useState<FormField[]>(initialFields);
  const [selectedFieldId, setSelectedFieldId] = useState<string | null>(null);
  const [showPresets, setShowPresets] = useState(true);

  const addField = (presetId: string) => {
    const preset = fieldPresets.find((p) => p.id === presetId);
    if (!preset) return;

    const newField: FormField = {
      id: Date.now().toString(),
      presetId,
      label: preset.label,
      placeholder: `Enter ${preset.label.toLowerCase()}`,
      required: false,
      section: "General",
      fieldType: preset.type,
    };
    setFields([...fields, newField]);
    setSelectedFieldId(newField.id);
  };

  const addCustomField = (customField: { name: string; type: string; placeholder: string; section: string }) => {
    const presetId = fieldTypeToPresetId[customField.type] || "text";
    const preset = fieldPresets.find((p) => p.id === presetId);
    
    const newField: FormField = {
      id: Date.now().toString(),
      presetId,
      label: customField.name,
      placeholder: customField.placeholder,
      required: false,
      section: customField.section,
      fieldType: customField.type,
    };
    setFields([...fields, newField]);
    setSelectedFieldId(newField.id);
  };

  const removeField = (id: string) => {
    setFields(fields.filter((f) => f.id !== id));
    if (selectedFieldId === id) setSelectedFieldId(null);
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFields(fields.map((f) => (f.id === id ? { ...f, ...updates } : f)));
  };

  const selectedField = fields.find((f) => f.id === selectedFieldId);

  return (
    <DashboardLayout>
      <div className="h-[calc(100vh-8rem)] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Link to="/dashboard/forms">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
            <div>
              <Input
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                className="text-xl font-bold border-none p-0 h-auto focus-visible:ring-0 bg-transparent"
              />
              <Input
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                placeholder="Add a description..."
                className="text-sm text-muted-foreground border-none p-0 h-auto focus-visible:ring-0 bg-transparent"
              />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2">
              <Eye className="w-4 h-4" />
              Preview
            </Button>
            <Button className="gap-2">
              <Save className="w-4 h-4" />
              Save Form
            </Button>
          </div>
        </div>

        {/* Main content */}
        <div className="flex-1 grid lg:grid-cols-12 gap-6 min-h-0">
          {/* Field Presets Panel */}
          <div className="lg:col-span-3 order-2 lg:order-1">
            <Card className="h-full">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Add Fields</CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPresets(!showPresets)}
                  >
                    {showPresets ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </Button>
                </div>
                <CardDescription>Click to add to form</CardDescription>
              </CardHeader>
              {showPresets && (
                <CardContent className="space-y-2 overflow-y-auto max-h-[60vh]">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
                    Business Presets
                  </p>
                  {fieldPresets.slice(0, 10).map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => addField(preset.id)}
                      className="w-full flex items-center gap-3 p-2.5 rounded-lg border border-transparent hover:border-border hover:bg-muted/50 transition-colors text-left"
                    >
                      <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center shrink-0">
                        <preset.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-sm font-medium text-foreground">{preset.label}</span>
                    </button>
                  ))}
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mt-4 mb-2">
                    Quick Add
                  </p>
                  <QuickAddFieldDialog onAddField={addCustomField} />
                </CardContent>
              )}
            </Card>
          </div>

          {/* Form Preview */}
          <div className="lg:col-span-5 order-1 lg:order-2">
            <Card className="h-full flex flex-col">
              <CardHeader className="pb-3 border-b">
                <CardTitle className="text-base">Form Preview</CardTitle>
                <CardDescription>Drag to reorder fields</CardDescription>
              </CardHeader>
              <CardContent className="flex-1 overflow-y-auto p-4">
                {fields.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8">
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                      <Plus className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground">Add fields from the left panel</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {fields.map((field) => {
                      const preset = fieldPresets.find((p) => p.id === field.presetId);
                      return (
                        <div
                          key={field.id}
                          onClick={() => setSelectedFieldId(field.id)}
                          className={cn(
                            "group p-4 rounded-lg border-2 cursor-pointer transition-all",
                            selectedFieldId === field.id
                              ? "border-primary bg-primary/5"
                              : "border-border hover:border-primary/50"
                          )}
                        >
                          <div className="flex items-start gap-3">
                            <div className="mt-1 cursor-grab text-muted-foreground hover:text-foreground">
                              <GripVertical className="w-4 h-4" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Label className="text-sm font-medium">
                                  {field.label}
                                  {field.required && <span className="text-destructive ml-1">*</span>}
                                </Label>
                              </div>
                              <Input
                                placeholder={field.placeholder}
                                disabled
                                className="bg-muted/50"
                              />
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8 text-destructive hover:text-destructive"
                              onClick={(e) => {
                                e.stopPropagation();
                                removeField(field.id);
                              }}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Field Settings */}
          <div className="lg:col-span-4 order-3">
            <Card className="h-full">
              <CardHeader className="pb-3 border-b">
                <CardTitle className="text-base flex items-center gap-2">
                  <Settings2 className="w-4 h-4" />
                  Field Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4">
                {selectedField ? (
                  <Tabs defaultValue="general">
                    <TabsList className="w-full">
                      <TabsTrigger value="general" className="flex-1">General</TabsTrigger>
                      <TabsTrigger value="validation" className="flex-1">Validation</TabsTrigger>
                    </TabsList>
                    <TabsContent value="general" className="space-y-4 mt-4">
                      <div className="space-y-2">
                        <Label htmlFor="fieldLabel">Label</Label>
                        <Input
                          id="fieldLabel"
                          value={selectedField.label}
                          onChange={(e) => updateField(selectedField.id, { label: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="fieldPlaceholder">Placeholder</Label>
                        <Input
                          id="fieldPlaceholder"
                          value={selectedField.placeholder}
                          onChange={(e) => updateField(selectedField.id, { placeholder: e.target.value })}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="fieldSection">Section</Label>
                        <Input
                          id="fieldSection"
                          value={selectedField.section}
                          onChange={(e) => updateField(selectedField.id, { section: e.target.value })}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <Label htmlFor="required">Required</Label>
                        <Switch
                          id="required"
                          checked={selectedField.required}
                          onCheckedChange={(checked) => updateField(selectedField.id, { required: checked })}
                        />
                      </div>
                    </TabsContent>
                    <TabsContent value="validation" className="space-y-4 mt-4">
                      <p className="text-sm text-muted-foreground">
                        Validation rules are automatically applied based on field type.
                      </p>
                      <div className="p-3 rounded-lg bg-muted/50 text-sm">
                        <p className="font-medium text-foreground mb-1">Current Field Type</p>
                        <p className="text-muted-foreground capitalize">{selectedField.presetId.replace(/_/g, " ")}</p>
                      </div>
                    </TabsContent>
                  </Tabs>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8">
                    <Settings2 className="w-8 h-8 text-muted-foreground mb-3" />
                    <p className="text-muted-foreground">Select a field to edit its settings</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Plus,
  Type,
  Hash,
  Calendar,
  Mail,
  Phone,
  FileText,
  ToggleLeft,
  List,
  Clock,
  Link2,
  DollarSign,
} from "lucide-react";
import { cn } from "@/lib/utils";

const fieldTypes = [
  { id: "text", label: "Text", icon: Type, description: "Single line text input" },
  { id: "textarea", label: "Long Text", icon: FileText, description: "Multi-line text area" },
  { id: "number", label: "Number", icon: Hash, description: "Numeric values only" },
  { id: "email", label: "Email", icon: Mail, description: "Email with validation" },
  { id: "phone", label: "Phone", icon: Phone, description: "Phone number input" },
  { id: "date", label: "Date", icon: Calendar, description: "Date picker" },
  { id: "time", label: "Time", icon: Clock, description: "Time picker" },
  { id: "datetime", label: "Date & Time", icon: Calendar, description: "Date and time picker" },
  { id: "currency", label: "Currency", icon: DollarSign, description: "Money amount input" },
  { id: "url", label: "URL", icon: Link2, description: "Website link input" },
  { id: "dropdown", label: "Dropdown", icon: List, description: "Select from options" },
  { id: "toggle", label: "Yes/No", icon: ToggleLeft, description: "Boolean toggle switch" },
];

interface QuickAddFieldDialogProps {
  onAddField: (field: {
    name: string;
    type: string;
    placeholder: string;
    section: string;
  }) => void;
  defaultSection?: string;
}

export function QuickAddFieldDialog({ onAddField, defaultSection = "General" }: QuickAddFieldDialogProps) {
  const [open, setOpen] = useState(false);
  const [fieldName, setFieldName] = useState("");
  const [fieldType, setFieldType] = useState("text");
  const [placeholder, setPlaceholder] = useState("");
  const [section, setSection] = useState(defaultSection);
  const [step, setStep] = useState<"name" | "type">("name");

  const selectedType = fieldTypes.find(t => t.id === fieldType);

  const handleSubmit = () => {
    if (!fieldName.trim()) return;
    
    onAddField({
      name: fieldName.trim(),
      type: fieldType,
      placeholder: placeholder.trim() || `Enter ${fieldName.toLowerCase()}`,
      section,
    });

    // Reset form
    setFieldName("");
    setFieldType("text");
    setPlaceholder("");
    setSection(defaultSection);
    setStep("name");
    setOpen(false);
  };

  const handleNext = () => {
    if (fieldName.trim()) {
      setStep("type");
    }
  };

  const handleBack = () => {
    setStep("name");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (step === "name" && fieldName.trim()) {
        handleNext();
      } else if (step === "type") {
        handleSubmit();
      }
    }
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => {
      setOpen(isOpen);
      if (!isOpen) {
        setFieldName("");
        setFieldType("text");
        setPlaceholder("");
        setStep("name");
      }
    }}>
      <DialogTrigger asChild>
        <Button variant="outline" className="w-full gap-2 border-dashed">
          <Plus className="w-4 h-4" />
          Quick Add Field
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {step === "name" ? "Create New Field" : "Choose Field Type"}
          </DialogTitle>
          <DialogDescription>
            {step === "name" 
              ? "Enter a name for your custom field"
              : "Select what kind of data this field will collect"
            }
          </DialogDescription>
        </DialogHeader>

        {step === "name" ? (
          <div className="space-y-4 py-4" onKeyDown={handleKeyDown}>
            <div className="space-y-2">
              <Label htmlFor="fieldName">Field Name *</Label>
              <Input
                id="fieldName"
                placeholder="e.g., Start Date, Contract ID, Amount"
                value={fieldName}
                onChange={(e) => setFieldName(e.target.value)}
                autoFocus
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="section">Section</Label>
              <Input
                id="section"
                placeholder="e.g., Personal Info, Payment Details"
                value={section}
                onChange={(e) => setSection(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Group related fields together
              </p>
            </div>
          </div>
        ) : (
          <div className="py-4 space-y-4">
            <div className="grid grid-cols-3 gap-2">
              {fieldTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    type="button"
                    onClick={() => setFieldType(type.id)}
                    className={cn(
                      "flex flex-col items-center gap-1.5 p-3 rounded-lg border-2 transition-all text-center",
                      fieldType === type.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50 hover:bg-muted/50"
                    )}
                  >
                    <Icon className={cn(
                      "w-5 h-5",
                      fieldType === type.id ? "text-primary" : "text-muted-foreground"
                    )} />
                    <span className="text-xs font-medium">{type.label}</span>
                  </button>
                );
              })}
            </div>

            {selectedType && (
              <div className="p-3 rounded-lg bg-muted/50">
                <p className="text-sm font-medium text-foreground">{selectedType.label}</p>
                <p className="text-xs text-muted-foreground">{selectedType.description}</p>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="placeholder">Placeholder (optional)</Label>
              <Input
                id="placeholder"
                placeholder={`Enter ${fieldName.toLowerCase() || "value"}`}
                value={placeholder}
                onChange={(e) => setPlaceholder(e.target.value)}
              />
            </div>
          </div>
        )}

        <DialogFooter className="gap-2 sm:gap-0">
          {step === "type" && (
            <Button type="button" variant="ghost" onClick={handleBack}>
              Back
            </Button>
          )}
          {step === "name" ? (
            <Button onClick={handleNext} disabled={!fieldName.trim()}>
              Next
            </Button>
          ) : (
            <Button onClick={handleSubmit}>
              Add Field
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

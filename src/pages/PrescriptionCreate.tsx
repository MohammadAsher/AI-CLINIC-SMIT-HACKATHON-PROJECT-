import { useState } from "react";
import { PageHeader } from "@/components/shared/StatCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { usePatients } from "@/hooks/useFirestore";
import { Plus, Trash2, FileText, Brain } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

const PrescriptionCreate = () => {
  const { toast } = useToast();
  const { patients } = usePatients();
  const [medicines, setMedicines] = useState([{ name: "", dosage: "", duration: "" }]);
  const [aiEnabled, setAiEnabled] = useState(false);
  const [formData, setFormData] = useState({
    patientId: "",
    notes: ""
  });

  const addMedicine = () => setMedicines([...medicines, { name: "", dosage: "", duration: "" }]);
  const removeMedicine = (i: number) => setMedicines(medicines.filter((_, idx) => idx !== i));
  const updateMedicine = (i: number, field: string, value: string) => {
    const updated = [...medicines];
    (updated[i] as any)[field] = value;
    setMedicines(updated);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.patientId) {
      toast({ title: "Error", description: "Please select a patient", variant: "destructive" });
      return;
    }
    
    const patient = patients.find(p => p.id === formData.patientId);
    
    // In a real app, this would save to Firestore
    console.log("Prescription:", {
      patientName: patient?.name,
      date: format(new Date(), "yyyy-MM-dd"),
      medicines: medicines.filter(m => m.name),
      notes: formData.notes
    });
    
    toast({ title: "Prescription Created", description: "PDF generation triggered (UI only)" });
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Create Prescription" description="Generate a new prescription" />

      <form onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-6">
        <div className="rounded-xl border bg-card p-6 space-y-4">
          <div className="space-y-2">
            <Label>Patient</Label>
            <Select value={formData.patientId} onValueChange={(v) => handleInputChange("patientId", v)}>
              <SelectTrigger><SelectValue placeholder="Select patient" /></SelectTrigger>
              <SelectContent>
                {patients.map((p) => (
                  <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <Label className="text-base">Medicines</Label>
              <Button type="button" variant="outline" size="sm" onClick={addMedicine}>
                <Plus className="mr-1 h-3 w-3" /> Add
              </Button>
            </div>
            <div className="space-y-3">
              {medicines.map((med, i) => (
                <div key={i} className="flex gap-2 items-end">
                  <div className="flex-1 space-y-1">
                    <Label className="text-xs">Name</Label>
                    <Input placeholder="Medicine" value={med.name} onChange={(e) => updateMedicine(i, "name", e.target.value)} />
                  </div>
                  <div className="w-28 space-y-1">
                    <Label className="text-xs">Dosage</Label>
                    <Input placeholder="500mg" value={med.dosage} onChange={(e) => updateMedicine(i, "dosage", e.target.value)} />
                  </div>
                  <div className="w-28 space-y-1">
                    <Label className="text-xs">Duration</Label>
                    <Input placeholder="7 days" value={med.duration} onChange={(e) => updateMedicine(i, "duration", e.target.value)} />
                  </div>
                  {medicines.length > 1 && (
                    <Button type="button" variant="ghost" size="icon" onClick={() => removeMedicine(i)}>
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label>Notes</Label>
            <Textarea 
              placeholder="Additional instructions..." 
              value={formData.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="flex items-center gap-2">
              <Brain className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">AI Explanation</span>
            </div>
            <Switch checked={aiEnabled} onCheckedChange={setAiEnabled} />
          </div>

          {aiEnabled && (
            <div className="rounded-lg bg-primary/5 border border-primary/20 p-4">
              <p className="text-sm text-muted-foreground">
                AI will generate patient-friendly explanations for each medication, including purpose, side effects, and interaction warnings.
              </p>
            </div>
          )}
        </div>

        <div className="flex gap-3">
          <Button type="submit" className="flex-1">
            <FileText className="mr-2 h-4 w-4" /> Generate Prescription PDF
          </Button>
        </div>
      </form>
    </div>
  );
};

export default PrescriptionCreate;

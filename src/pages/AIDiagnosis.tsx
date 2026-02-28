import { useState } from "react";
import { PageHeader } from "@/components/shared/StatCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Brain, AlertTriangle, TestTubes, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const mockResults = {
  conditions: [
    { name: "Common Cold", probability: "High" },
    { name: "Seasonal Allergies", probability: "Medium" },
    { name: "Sinusitis", probability: "Low" },
  ],
  riskLevel: "Low",
  suggestedTests: ["Complete Blood Count", "Allergy Panel", "Nasal Swab"],
};

const AIDiagnosis = () => {
  const { toast } = useToast();
  const [analyzed, setAnalyzed] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setAnalyzed(true);
      setLoading(false);
      toast({ title: "Analysis Complete", description: "AI diagnosis results ready" });
    }, 1500);
  };

  const riskColors: Record<string, string> = {
    Low: "bg-success/10 text-success",
    Medium: "bg-warning/10 text-warning",
    High: "bg-destructive/10 text-destructive",
  };

  return (
    <div className="space-y-6">
      <PageHeader title="AI Smart Diagnosis" description="AI-powered symptom analysis" />

      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={handleAnalyze} className="rounded-xl border bg-card p-6 space-y-4">
          <div className="space-y-2">
            <Label>Symptoms</Label>
            <Textarea placeholder="Describe symptoms: headache, runny nose, fatigue..." rows={4} required />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Age</Label>
              <Input type="number" placeholder="34" required />
            </div>
            <div className="space-y-2">
              <Label>Gender</Label>
              <Select><SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label>Medical History</Label>
            <Textarea placeholder="Previous conditions, allergies..." rows={3} />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            <Brain className="mr-2 h-4 w-4" />
            {loading ? "Analyzing..." : "Analyze Symptoms"}
          </Button>
        </form>

        {analyzed ? (
          <div className="space-y-4">
            <div className="rounded-xl border bg-card p-6">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-card-foreground">
                <Shield className="h-5 w-5 text-primary" /> Possible Conditions
              </h3>
              <div className="space-y-3">
                {mockResults.conditions.map((c, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg border p-3">
                    <span className="font-medium text-card-foreground">{c.name}</span>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${riskColors[c.probability] || ""}`}>
                      {c.probability}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border bg-card p-6">
              <h3 className="mb-2 flex items-center gap-2 font-semibold text-card-foreground">
                <AlertTriangle className="h-4 w-4 text-warning" /> Risk Level
              </h3>
              <span className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${riskColors[mockResults.riskLevel]}`}>
                {mockResults.riskLevel}
              </span>
            </div>

            <div className="rounded-xl border bg-card p-6">
              <h3 className="mb-3 flex items-center gap-2 font-semibold text-card-foreground">
                <TestTubes className="h-4 w-4 text-primary" /> Suggested Tests
              </h3>
              <ul className="space-y-2">
                {mockResults.suggestedTests.map((t, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-card p-12 text-center">
            <Brain className="h-12 w-12 text-muted-foreground/30" />
            <h3 className="mt-4 text-lg font-semibold text-foreground">Enter Symptoms</h3>
            <p className="mt-1 text-sm text-muted-foreground">Fill out the form and click analyze to get AI-powered diagnosis suggestions.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIDiagnosis;

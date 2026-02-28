import StatCard, { PageHeader, StatusBadge } from "@/components/shared/StatCard";
import { CalendarDays, BarChart3, FileText, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAppointments, usePatients, usePrescriptions } from "@/hooks/useFirestore";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";

const DoctorDashboard = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { appointments, loading: appointmentsLoading } = useAppointments();
  const { patients, loading: patientsLoading } = usePatients();
  const { prescriptions, loading: prescriptionsLoading } = usePrescriptions();

  const today = format(new Date(), "yyyy-MM-dd");
  const todayAppts = appointments.filter(a => a.date === today);

  const isLoading = appointmentsLoading || patientsLoading || prescriptionsLoading;

  const handleQuickDiagnosis = () => {
    toast({ title: "Quick Diagnosis", description: "Opening diagnosis form..." });
    navigate("/ai-diagnosis");
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Doctor Dashboard" description="Your schedule and stats">
        <Button onClick={handleQuickDiagnosis}>
          <Plus className="mr-2 h-4 w-4" /> Quick Diagnosis
        </Button>
      </PageHeader>

      {isLoading ? (
        <div className="flex items-center justify-center h-40">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard 
              title="Today's Appointments" 
              value={todayAppts.length.toString()} 
              icon={CalendarDays} 
              variant="primary" 
            />
            <StatCard 
              title="Monthly Patients" 
              value={patients.length.toString()} 
              icon={BarChart3} 
              trend="+5%" 
              variant="success" 
            />
            <StatCard 
              title="Prescriptions" 
              value={prescriptions.length.toString()} 
              icon={FileText} 
              variant="warning" 
            />
          </div>

          <div className="rounded-xl border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-card-foreground">Upcoming Appointments</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {appointments.slice(0, 5).map((a) => (
                  <TableRow key={a.id}>
                    <TableCell className="font-medium">{a.patientName}</TableCell>
                    <TableCell>{a.time}</TableCell>
                    <TableCell>{a.type}</TableCell>
                    <TableCell><StatusBadge status={a.status} /></TableCell>
                  </TableRow>
                ))}
                {appointments.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                      No appointments scheduled
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </>
      )}
    </div>
  );
};

export default DoctorDashboard;

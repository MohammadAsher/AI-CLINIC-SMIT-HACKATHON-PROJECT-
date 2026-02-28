import StatCard, { PageHeader, StatusBadge } from "@/components/shared/StatCard";
import { CalendarDays, Activity, Download, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAppointments } from "@/hooks/useFirestore";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

const PatientDashboard = () => {
  const { toast } = useToast();
  const { appointments, loading } = useAppointments();

  // Get the first patient's appointments (in a real app, this would be based on logged-in user)
  const patientAppointments = appointments.slice(0, 4);

  const nextAppointment = appointments.find(a => {
    const appointmentDate = new Date(a.date);
    return appointmentDate >= new Date() && a.status !== "cancelled";
  });

  return (
    <div className="space-y-6">
      <PageHeader title="Patient Dashboard" description="Your health overview" />

      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard 
              title="Upcoming Appointment" 
              value={nextAppointment ? `${format(new Date(nextAppointment.date), "MMM dd, h:mm a")}` : "None scheduled"} 
              icon={CalendarDays} 
              description={nextAppointment ? `${nextAppointment.doctorName} — ${nextAppointment.type}` : "No upcoming appointments"} 
              variant="primary" 
            />
            <StatCard 
              title="Total Visits" 
              value={appointments.length.toString()} 
              icon={Activity} 
              variant="success" 
            />
          </div>

          <div className="rounded-xl border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-card-foreground">Appointment History</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Doctor</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {patientAppointments.map((a) => (
                  <TableRow key={a.id}>
                    <TableCell>{a.date}</TableCell>
                    <TableCell>{a.doctorName}</TableCell>
                    <TableCell>{a.type}</TableCell>
                    <TableCell><StatusBadge status={a.status} /></TableCell>
                  </TableRow>
                ))}
                {patientAppointments.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                      No appointment history
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Button variant="outline" className="h-auto py-4" onClick={() => toast({ title: "Downloading...", description: "Prescription PDF ready" })}>
              <Download className="mr-2 h-5 w-5" /> Download Prescription
            </Button>
            <div className="rounded-xl border bg-card p-6">
              <div className="flex items-center gap-2 mb-3">
                <Brain className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-card-foreground">AI Health Insight</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Based on your recent visit, maintaining a balanced diet and regular exercise is recommended.
                Your blood pressure readings are within normal range. Next check-up recommended in 3 months.
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default PatientDashboard;

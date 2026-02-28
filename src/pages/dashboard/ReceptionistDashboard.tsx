import StatCard, { PageHeader, StatusBadge } from "@/components/shared/StatCard";
import { Users, CalendarDays, UserPlus, CalendarPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAppointments, usePatients } from "@/hooks/useFirestore";
import { useNavigate } from "react-router-dom";
import { format } from "date-fns";

const ReceptionistDashboard = () => {
  const navigate = useNavigate();
  const { appointments, loading: appointmentsLoading } = useAppointments();
  const { patients, loading: patientsLoading } = usePatients();

  const today = format(new Date(), "yyyy-MM-dd");
  const todayAppts = appointments.filter(a => a.date === today);

  const isLoading = appointmentsLoading || patientsLoading;

  return (
    <div className="space-y-6">
      <PageHeader title="Receptionist Dashboard" description="Manage patients and appointments">
        <Button onClick={() => navigate("/patients")}><UserPlus className="mr-2 h-4 w-4" /> Add Patient</Button>
        <Button variant="outline" onClick={() => navigate("/appointments")}><CalendarPlus className="mr-2 h-4 w-4" /> Book Appointment</Button>
      </PageHeader>

      {isLoading ? (
        <div className="flex items-center justify-center h-40">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard 
              title="Total Patients" 
              value={patients.length.toLocaleString()} 
              icon={Users} 
              variant="primary" 
            />
            <StatCard 
              title="Today's Appointments" 
              value={todayAppts.length.toString()} 
              icon={CalendarDays} 
              variant="success" 
            />
          </div>

          <div className="rounded-xl border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-card-foreground">Today's Schedule</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Doctor</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {todayAppts.map((a) => (
                  <TableRow key={a.id}>
                    <TableCell className="font-medium">{a.patientName}</TableCell>
                    <TableCell>{a.doctorName}</TableCell>
                    <TableCell>{a.time}</TableCell>
                    <TableCell><StatusBadge status={a.status} /></TableCell>
                  </TableRow>
                ))}
                {todayAppts.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                      No appointments for today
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

export default ReceptionistDashboard;

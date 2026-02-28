import StatCard, { PageHeader } from "@/components/shared/StatCard";
import { Users, UserCheck, CalendarDays, DollarSign, Activity } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { usePatients, useAppointments, useDoctors, useActivityLogs } from "@/hooks/useFirestore";
import { format } from "date-fns";

const AdminDashboard = () => {
  const { patients, loading: patientsLoading } = usePatients();
  const { appointments, loading: appointmentsLoading } = useAppointments();
  const { doctors, loading: doctorsLoading } = useDoctors();
  const { activityLogs, loading: activityLoading } = useActivityLogs();

  const today = format(new Date(), "yyyy-MM-dd");
  const todayAppointments = appointments.filter(a => a.date === today);

  // Calculate revenue (mock calculation based on appointments)
  const revenue = appointments.length * 100;

  const isLoading = patientsLoading || appointmentsLoading || doctorsLoading || activityLoading;

  return (
    <div className="space-y-6">
      <PageHeader title="Admin Dashboard" description="Overview of clinic operations" />

      {isLoading ? (
        <div className="flex items-center justify-center h-40">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard 
              title="Total Patients" 
              value={patients.length.toLocaleString()} 
              icon={Users} 
              trend="+12% from last month" 
              variant="primary" 
            />
            <StatCard 
              title="Total Doctors" 
              value={doctors.length.toString()} 
              icon={UserCheck} 
              variant="success" 
            />
            <StatCard 
              title="Monthly Appointments" 
              value={todayAppointments.length.toString()} 
              icon={CalendarDays} 
              trend="+8%" 
              variant="warning" 
            />
            <StatCard 
              title="Revenue" 
              value={`$${revenue.toLocaleString()}`} 
              icon={DollarSign} 
              trend="+15%" 
              variant="default" 
            />
          </div>

          <div className="rounded-xl border bg-card p-6">
            <h3 className="mb-4 text-lg font-semibold text-card-foreground">Recent Activity</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Action</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activityLogs.slice(0, 5).map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="flex items-center gap-2">
                      <Activity className="h-3.5 w-3.5 text-muted-foreground" />
                      {log.action}
                    </TableCell>
                    <TableCell>{log.user}</TableCell>
                    <TableCell className="text-muted-foreground">{log.timestamp}</TableCell>
                  </TableRow>
                ))}
                {activityLogs.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-muted-foreground py-8">
                      No recent activity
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

export default AdminDashboard;

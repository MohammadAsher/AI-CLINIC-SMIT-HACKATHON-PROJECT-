import { useParams } from "react-router-dom";
import { PageHeader, StatusBadge } from "@/components/shared/StatCard";
import { usePatient, useAppointments, useDiagnoses, usePrescriptions } from "@/hooks/useFirestore";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { User, Calendar, Stethoscope, FileText } from "lucide-react";

const PatientDetail = () => {
  const { id } = useParams();
  const { patient, loading: patientLoading } = usePatient(id);
  const { appointments, loading: appointmentsLoading } = useAppointments();
  const { diagnoses, loading: diagnosesLoading } = useDiagnoses();
  const { prescriptions, loading: prescriptionsLoading } = usePrescriptions();

  // Filter data for this patient
  const patientAppointments = appointments.filter(a => a.patientName === patient?.name);
  const patientDiagnoses = diagnoses; // In real app, filter by patient
  const patientPrescriptions = prescriptions.filter(p => p.patientName === patient?.name);

  const isLoading = patientLoading || appointmentsLoading || diagnosesLoading || prescriptionsLoading;

  if (!patient && !patientLoading) {
    return (
      <div className="space-y-6">
        <PageHeader title="Patient Profile" description="Patient not found" />
        <div className="text-center text-muted-foreground py-8">
          The requested patient could not be found.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Patient Profile" description="Detailed patient information" />

      {isLoading ? (
        <div className="flex items-center justify-center h-40">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : patient ? (
        <>
          <div className="rounded-xl border bg-card p-6">
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-primary/10 text-primary text-xl">
                  {patient.name.split(" ").map((n) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="text-xl font-bold text-card-foreground">{patient.name}</h2>
                <p className="text-sm text-muted-foreground">{patient.age} yrs • {patient.gender} • {patient.contact}</p>
                <p className="text-sm text-muted-foreground">{patient.email}</p>
                <StatusBadge status={patient.status} />
              </div>
            </div>
          </div>

          {/* Medical History Timeline */}
          <div className="rounded-xl border bg-card p-6">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-card-foreground">
              <Stethoscope className="h-5 w-5 text-primary" /> Medical History
            </h3>
            {patientDiagnoses.length > 0 ? (
              <div className="relative space-y-6 pl-6 before:absolute before:left-2 before:top-2 before:h-[calc(100%-16px)] before:w-0.5 before:bg-border">
                {patientDiagnoses.map((d) => (
                  <div key={d.id} className="relative">
                    <div className="absolute -left-[18px] top-1 h-3 w-3 rounded-full bg-primary" />
                    <div className="rounded-lg border bg-secondary/50 p-4">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-card-foreground">{d.condition}</p>
                        <span className="text-xs text-muted-foreground">{d.date}</span>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">{d.doctor} — {d.notes}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-center py-8">No medical history available</p>
            )}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border bg-card p-6">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-card-foreground">
                <Calendar className="h-5 w-5 text-primary" /> Appointments
              </h3>
              {patientAppointments.length > 0 ? (
                <Table>
                  <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Doctor</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                  <TableBody>
                    {patientAppointments.slice(0, 3).map((a) => (
                      <TableRow key={a.id}>
                        <TableCell>{a.date}</TableCell>
                        <TableCell>{a.doctorName}</TableCell>
                        <TableCell><StatusBadge status={a.status} /></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <p className="text-muted-foreground text-center py-8">No appointments</p>
              )}
            </div>

            <div className="rounded-xl border bg-card p-6">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-card-foreground">
                <FileText className="h-5 w-5 text-primary" /> Prescriptions
              </h3>
              {patientPrescriptions.length > 0 ? (
                <Table>
                  <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Medicines</TableHead></TableRow></TableHeader>
                  <TableBody>
                    {patientPrescriptions.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell>{p.date}</TableCell>
                        <TableCell>{p.medicines.map((m) => m.name).join(", ")}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <p className="text-muted-foreground text-center py-8">No prescriptions</p>
              )}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
};

export default PatientDetail;

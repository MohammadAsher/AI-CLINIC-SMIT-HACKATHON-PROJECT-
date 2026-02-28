import { Patient, Appointment, ActivityLog, Prescription, Diagnosis } from "@/types";

export const mockPatients: Patient[] = [
  { id: "1", name: "Sarah Johnson", age: 34, gender: "Female", contact: "+1 555-0101", email: "sarah@email.com", lastVisit: "2026-02-25", status: "Active" },
  { id: "2", name: "Michael Chen", age: 45, gender: "Male", contact: "+1 555-0102", email: "michael@email.com", lastVisit: "2026-02-20", status: "Active" },
  { id: "3", name: "Emily Davis", age: 28, gender: "Female", contact: "+1 555-0103", email: "emily@email.com", lastVisit: "2026-02-18", status: "Active" },
  { id: "4", name: "James Wilson", age: 62, gender: "Male", contact: "+1 555-0104", email: "james@email.com", lastVisit: "2026-02-15", status: "Inactive" },
  { id: "5", name: "Maria Garcia", age: 39, gender: "Female", contact: "+1 555-0105", email: "maria@email.com", lastVisit: "2026-02-27", status: "Active" },
  { id: "6", name: "Robert Lee", age: 51, gender: "Male", contact: "+1 555-0106", email: "robert@email.com", lastVisit: "2026-02-10", status: "Active" },
];

export const mockAppointments: Appointment[] = [
  { id: "1", patientName: "Sarah Johnson", doctorName: "Dr. Smith", date: "2026-02-28", time: "09:00 AM", status: "confirmed", type: "Check-up" },
  { id: "2", patientName: "Michael Chen", doctorName: "Dr. Patel", date: "2026-02-28", time: "10:30 AM", status: "pending", type: "Follow-up" },
  { id: "3", patientName: "Emily Davis", doctorName: "Dr. Smith", date: "2026-02-28", time: "02:00 PM", status: "confirmed", type: "Consultation" },
  { id: "4", patientName: "James Wilson", doctorName: "Dr. Kim", date: "2026-03-01", time: "11:00 AM", status: "pending", type: "Lab Review" },
  { id: "5", patientName: "Maria Garcia", doctorName: "Dr. Patel", date: "2026-03-01", time: "03:30 PM", status: "completed", type: "Check-up" },
  { id: "6", patientName: "Robert Lee", doctorName: "Dr. Smith", date: "2026-02-27", time: "09:30 AM", status: "completed", type: "Follow-up" },
];

export const mockActivityLog: ActivityLog[] = [
  { id: "1", action: "New patient registered", user: "Receptionist Jane", timestamp: "2 min ago", type: "info" },
  { id: "2", action: "Appointment completed", user: "Dr. Smith", timestamp: "15 min ago", type: "success" },
  { id: "3", action: "Prescription generated", user: "Dr. Patel", timestamp: "30 min ago", type: "success" },
  { id: "4", action: "Appointment cancelled", user: "Patient Wilson", timestamp: "1 hr ago", type: "warning" },
  { id: "5", action: "Lab results uploaded", user: "Lab Tech Mike", timestamp: "2 hrs ago", type: "info" },
];

export const mockPrescriptions: Prescription[] = [
  { id: "1", patientName: "Sarah Johnson", date: "2026-02-25", medicines: [{ name: "Amoxicillin", dosage: "500mg", duration: "7 days" }, { name: "Ibuprofen", dosage: "200mg", duration: "5 days" }], notes: "Take after meals" },
  { id: "2", patientName: "Michael Chen", date: "2026-02-20", medicines: [{ name: "Metformin", dosage: "1000mg", duration: "30 days" }], notes: "Monitor blood sugar" },
];

export const mockDiagnoses: Diagnosis[] = [
  { id: "1", condition: "Upper Respiratory Infection", date: "2026-02-25", doctor: "Dr. Smith", notes: "Mild symptoms, antibiotics prescribed" },
  { id: "2", condition: "Type 2 Diabetes", date: "2026-02-20", doctor: "Dr. Patel", notes: "Initial diagnosis, lifestyle changes recommended" },
  { id: "3", condition: "Hypertension", date: "2026-02-15", doctor: "Dr. Kim", notes: "Stage 1, monitor and follow up" },
];

export const monthlyAppointmentsData = [
  { month: "Sep", count: 45 },
  { month: "Oct", count: 62 },
  { month: "Nov", count: 58 },
  { month: "Dec", count: 71 },
  { month: "Jan", count: 65 },
  { month: "Feb", count: 78 },
];

export const diagnosisDistribution = [
  { name: "Respiratory", value: 30, fill: "hsl(217, 91%, 50%)" },
  { name: "Diabetes", value: 22, fill: "hsl(142, 71%, 45%)" },
  { name: "Hypertension", value: 18, fill: "hsl(38, 92%, 50%)" },
  { name: "Orthopedic", value: 15, fill: "hsl(280, 65%, 55%)" },
  { name: "Other", value: 15, fill: "hsl(215, 15%, 50%)" },
];

export const doctors = [
  { id: "d1", name: "Dr. Smith" },
  { id: "d2", name: "Dr. Patel" },
  { id: "d3", name: "Dr. Kim" },
  { id: "d4", name: "Dr. Johnson" },
];

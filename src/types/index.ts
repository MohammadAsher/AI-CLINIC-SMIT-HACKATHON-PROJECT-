export type UserRole = "admin" | "doctor" | "receptionist" | "patient";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  contact: string;
  email: string;
  lastVisit: string;
  status: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  time: string;
  status: "pending" | "confirmed" | "completed" | "cancelled";
  type: string;
}

export interface Diagnosis {
  id: string;
  condition: string;
  date: string;
  doctor: string;
  notes: string;
}

export interface Prescription {
  id: string;
  patientName: string;
  date: string;
  medicines: { name: string; dosage: string; duration: string }[];
  notes: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  type: "info" | "success" | "warning";
}

export interface Doctor {
  id: string;
  name: string;
  specialization?: string;
  email?: string;
  contact?: string;
}

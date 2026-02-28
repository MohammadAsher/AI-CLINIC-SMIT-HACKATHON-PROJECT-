import { db } from "./firebase";
import { 
  collection, 
  addDoc, 
  setDoc, 
  doc, 
  getDocs, 
  query, 
  where,
  writeBatch
} from "firebase/firestore";
import { 
  mockPatients, 
  mockAppointments, 
  mockActivityLog, 
  mockPrescriptions, 
  mockDiagnoses,
  monthlyAppointmentsData,
  diagnosisDistribution,
  doctors
} from "@/data/mockData";

// Collection names
const COLLECTIONS = {
  PATIENTS: "patients",
  APPOINTMENTS: "appointments",
  ACTIVITY_LOGS: "activityLogs",
  PRESCRIPTIONS: "prescriptions",
  DIAGNOSES: "diagnoses",
  MONTHLY_APPOINTMENTS: "monthlyAppointments",
  DIAGNOSIS_DISTRIBUTION: "diagnosisDistribution",
  DOCTORS: "doctors"
};

// Check if data already exists in a collection
async function collectionHasData(collectionName: string): Promise<boolean> {
  const querySnapshot = await getDocs(collection(db, collectionName));
  return !querySnapshot.empty;
}

// Migrate patients
async function migratePatients(): Promise<number> {
  const count = mockPatients.length;
  for (const patient of mockPatients) {
    await setDoc(doc(db, COLLECTIONS.PATIENTS, patient.id), patient);
  }
  return count;
}

// Migrate appointments
async function migrateAppointments(): Promise<number> {
  const count = mockAppointments.length;
  for (const appointment of mockAppointments) {
    await setDoc(doc(db, COLLECTIONS.APPOINTMENTS, appointment.id), appointment);
  }
  return count;
}

// Migrate activity logs
async function migrateActivityLogs(): Promise<number> {
  const count = mockActivityLog.length;
  for (const log of mockActivityLog) {
    await setDoc(doc(db, COLLECTIONS.ACTIVITY_LOGS, log.id), log);
  }
  return count;
}

// Migrate prescriptions
async function migratePrescriptions(): Promise<number> {
  const count = mockPrescriptions.length;
  for (const prescription of mockPrescriptions) {
    await setDoc(doc(db, COLLECTIONS.PRESCRIPTIONS, prescription.id), prescription);
  }
  return count;
}

// Migrate diagnoses
async function migrateDiagnoses(): Promise<number> {
  const count = mockDiagnoses.length;
  for (const diagnosis of mockDiagnoses) {
    await setDoc(doc(db, COLLECTIONS.DIAGNOSES, diagnosis.id), diagnosis);
  }
  return count;
}

// Migrate monthly appointments data
async function migrateMonthlyAppointments(): Promise<number> {
  const count = monthlyAppointmentsData.length;
  for (const data of monthlyAppointmentsData) {
    await addDoc(collection(db, COLLECTIONS.MONTHLY_APPOINTMENTS), data);
  }
  return count;
}

// Migrate diagnosis distribution data
async function migrateDiagnosisDistribution(): Promise<number> {
  const count = diagnosisDistribution.length;
  for (const data of diagnosisDistribution) {
    await addDoc(collection(db, COLLECTIONS.DIAGNOSIS_DISTRIBUTION), data);
  }
  return count;
}

// Migrate doctors
async function migrateDoctors(): Promise<number> {
  const count = doctors.length;
  for (const doctor of doctors) {
    await setDoc(doc(db, COLLECTIONS.DOCTORS, doctor.id), doctor);
  }
  return count;
}

// Main migration function
export async function migrateAllData(): Promise<{
  success: boolean;
  message: string;
  counts: Record<string, number>;
}> {
  const counts: Record<string, number> = {};
  
  try {
    // Migrate each collection
    counts.patients = await migratePatients();
    counts.appointments = await migrateAppointments();
    counts.activityLogs = await migrateActivityLogs();
    counts.prescriptions = await migratePrescriptions();
    counts.diagnoses = await migrateDiagnoses();
    counts.monthlyAppointments = await migrateMonthlyAppointments();
    counts.diagnosisDistribution = await migrateDiagnosisDistribution();
    counts.doctors = await migrateDoctors();

    return {
      success: true,
      message: "Data migrated successfully!",
      counts
    };
  } catch (error) {
    console.error("Migration error:", error);
    return {
      success: false,
      message: `Migration failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      counts
    };
  }
}

// Check if data has already been migrated
export async function isDataMigrated(): Promise<boolean> {
  return await collectionHasData(COLLECTIONS.PATIENTS);
}

import { useState, useEffect } from "react";
import { 
  collection, 
  query, 
  where, 
  orderBy, 
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Patient, Appointment, Diagnosis, Prescription, ActivityLog, Doctor } from "@/types";

// Collection references
const COLLECTIONS = {
  PATIENTS: "patients",
  APPOINTMENTS: "appointments",
  DOCTORS: "doctors",
  DIAGNOSES: "diagnoses",
  PRESCRIPTIONS: "prescriptions",
  ACTIVITY_LOGS: "activityLogs"
};

// Hook for fetching patients
export function usePatients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, COLLECTIONS.PATIENTS), orderBy("name"));
    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Patient));
        setPatients(data);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const addPatient = async (patient: Omit<Patient, "id">) => {
    const docRef = await addDoc(collection(db, COLLECTIONS.PATIENTS), patient);
    return docRef.id;
  };

  const updatePatient = async (id: string, data: Partial<Patient>) => {
    await updateDoc(doc(db, COLLECTIONS.PATIENTS, id), data);
  };

  const deletePatient = async (id: string) => {
    await deleteDoc(doc(db, COLLECTIONS.PATIENTS, id));
  };

  return { patients, loading, error, addPatient, updatePatient, deletePatient };
}

// Hook for fetching appointments
export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, COLLECTIONS.APPOINTMENTS), orderBy("date"), orderBy("time"));
    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Appointment));
        setAppointments(data);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const addAppointment = async (appointment: Omit<Appointment, "id">) => {
    const docRef = await addDoc(collection(db, COLLECTIONS.APPOINTMENTS), appointment);
    return docRef.id;
  };

  const updateAppointment = async (id: string, data: Partial<Appointment>) => {
    await updateDoc(doc(db, COLLECTIONS.APPOINTMENTS, id), data);
  };

  const deleteAppointment = async (id: string) => {
    await deleteDoc(doc(db, COLLECTIONS.APPOINTMENTS, id));
  };

  return { appointments, loading, error, addAppointment, updateAppointment, deleteAppointment };
}

// Hook for fetching doctors
export function useDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, COLLECTIONS.DOCTORS), orderBy("name"));
    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Doctor));
        setDoctors(data);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const addDoctor = async (doctor: Omit<Doctor, "id">) => {
    const docRef = await addDoc(collection(db, COLLECTIONS.DOCTORS), doctor);
    return docRef.id;
  };

  const updateDoctor = async (id: string, data: Partial<Doctor>) => {
    await updateDoc(doc(db, COLLECTIONS.DOCTORS, id), data);
  };

  const deleteDoctor = async (id: string) => {
    await deleteDoc(doc(db, COLLECTIONS.DOCTORS, id));
  };

  return { doctors, loading, error, addDoctor, updateDoctor, deleteDoctor };
}

// Hook for fetching diagnoses
export function useDiagnoses() {
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, COLLECTIONS.DIAGNOSES), orderBy("date", "desc"));
    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Diagnosis));
        setDiagnoses(data);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const addDiagnosis = async (diagnosis: Omit<Diagnosis, "id">) => {
    const docRef = await addDoc(collection(db, COLLECTIONS.DIAGNOSES), diagnosis);
    return docRef.id;
  };

  const updateDiagnosis = async (id: string, data: Partial<Diagnosis>) => {
    await updateDoc(doc(db, COLLECTIONS.DIAGNOSES, id), data);
  };

  const deleteDiagnosis = async (id: string) => {
    await deleteDoc(doc(db, COLLECTIONS.DIAGNOSES, id));
  };

  return { diagnoses, loading, error, addDiagnosis, updateDiagnosis, deleteDiagnosis };
}

// Hook for fetching prescriptions
export function usePrescriptions() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, COLLECTIONS.PRESCRIPTIONS), orderBy("date", "desc"));
    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Prescription));
        setPrescriptions(data);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const addPrescription = async (prescription: Omit<Prescription, "id">) => {
    const docRef = await addDoc(collection(db, COLLECTIONS.PRESCRIPTIONS), prescription);
    return docRef.id;
  };

  const updatePrescription = async (id: string, data: Partial<Prescription>) => {
    await updateDoc(doc(db, COLLECTIONS.PRESCRIPTIONS, id), data);
  };

  const deletePrescription = async (id: string) => {
    await deleteDoc(doc(db, COLLECTIONS.PRESCRIPTIONS, id));
  };

  return { prescriptions, loading, error, addPrescription, updatePrescription, deletePrescription };
}

// Hook for fetching activity logs
export function useActivityLogs() {
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, COLLECTIONS.ACTIVITY_LOGS), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ActivityLog));
        setActivityLogs(data);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, []);

  const addActivityLog = async (log: Omit<ActivityLog, "id">) => {
    const docRef = await addDoc(collection(db, COLLECTIONS.ACTIVITY_LOGS), {
      ...log,
      timestamp: new Date().toISOString()
    });
    return docRef.id;
  };

  return { activityLogs, loading, error, addActivityLog };
}

// Hook for getting a single patient by ID
export function usePatient(id: string | undefined) {
  const [patient, setPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }
    
    const unsubscribe = onSnapshot(doc(db, COLLECTIONS.PATIENTS, id), 
      (docSnap) => {
        if (docSnap.exists()) {
          setPatient({ id: docSnap.id, ...docSnap.data() } as Patient);
        } else {
          setPatient(null);
        }
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
    return () => unsubscribe();
  }, [id]);

  return { patient, loading, error };
}

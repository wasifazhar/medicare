import { apiRequest } from './api';

export type EmergencyContact = {
  name?: string;
  phone?: string;
  relationship?: string;
};

export type Insurance = {
  provider?: string;
  policyNumber?: string;
  groupNumber?: string;
  validUntil?: string;
};

export type PatientAppointment = {
  _id?: string;
  doctorName?: string;
  department?: string;
  date?: string;
  time?: string;
  status?: string;
  notes?: string;
};

export type Prescription = {
  _id?: string;
  medication?: string;
  dosage?: string;
  prescribedBy?: string;
  date?: string;
  duration?: string;
  notes?: string;
};

export type MedicalReport = {
  _id?: string;
  title?: string;
  type?: string;
  date?: string;
  findings?: string;
  fileUrl?: string;
};

export type Bill = {
  _id?: string;
  invoiceNumber?: string;
  date?: string;
  amount?: number;
  status?: string;
  description?: string;
};

export type Payment = {
  _id?: string;
  date?: string;
  amount?: number;
  method?: string;
  reference?: string;
  billRef?: string;
};

export type Patient = {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  gender?: string;
  dob?: string;
  age?: number | null;
  address?: string;
  photo?: string;
  bloodGroup?: string;
  medicalHistory?: string[];
  allergies?: string[];
  chronicDiseases?: string[];
  insurance?: Insurance;
  emergencyContact?: EmergencyContact;
  appointmentHistory?: PatientAppointment[];
  prescriptions?: Prescription[];
  reports?: MedicalReport[];
  bills?: Bill[];
  paymentHistory?: Payment[];
  createdAt?: string;
};

export const patientApi = {
  getAll: (params: Record<string, string> = {}) => {
    const qs = new URLSearchParams(params).toString();
    return apiRequest<{ success: boolean; patients: Patient[] }>(`/patients${qs ? '?' + qs : ''}`);
  },
  getById: (id: string) => apiRequest<{ success: boolean; patient: Patient }>(`/patients/${id}`),
  create: (body: Partial<Patient>) =>
    apiRequest<{ success: boolean; patient: Patient }>('/patients', { method: 'POST', body: JSON.stringify(body) }),
  update: (id: string, body: Partial<Patient>) =>
    apiRequest<{ success: boolean; patient: Patient }>(`/patients/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (id: string) => apiRequest<{ success: boolean }>(`/patients/${id}`, { method: 'DELETE' }),
  photo: (id: string, photo: string) =>
    apiRequest<{ success: boolean; patient: Patient }>(`/patients/${id}/photo`, {
      method: 'PATCH',
      body: JSON.stringify({ photo }),
    }),
};

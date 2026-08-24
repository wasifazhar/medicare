import { apiRequest } from './api';

export type DoctorAvailability = {
  day: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
};

export type DoctorReview = {
  _id?: string;
  patientName: string;
  rating: number;
  comment: string;
  date?: string;
};

export type DoctorAppointment = {
  _id?: string;
  patientName: string;
  date?: string;
  time?: string;
  status?: string;
  fee?: number;
};

export type Doctor = {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  gender?: string;
  dob?: string;
  address?: string;
  photo?: string;
  specialization: string;
  department?: string;
  qualifications?: string[];
  experience?: number;
  certifications?: string[];
  bio?: string;
  isActive: boolean;
  patientCount?: number;
  totalEarnings?: number;
  availability?: DoctorAvailability[];
  reviews?: DoctorReview[];
  appointmentHistory?: DoctorAppointment[];
  avgRating?: number;
  createdAt?: string;
};

export const doctorApi = {
  getAll: (params: Record<string, string> = {}) => {
    const qs = new URLSearchParams(params).toString();
    return apiRequest<{ success: boolean; doctors: Doctor[] }>(`/doctors${qs ? '?' + qs : ''}`);
  },
  getById: (id: string) => apiRequest<{ success: boolean; doctor: Doctor }>(`/doctors/${id}`),
  create: (body: Partial<Doctor>) =>
    apiRequest<{ success: boolean; doctor: Doctor }>('/doctors', { method: 'POST', body: JSON.stringify(body) }),
  update: (id: string, body: Partial<Doctor>) =>
    apiRequest<{ success: boolean; doctor: Doctor }>(`/doctors/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  delete: (id: string) => apiRequest<{ success: boolean }>(`/doctors/${id}`, { method: 'DELETE' }),
  toggle: (id: string) =>
    apiRequest<{ success: boolean; doctor: Doctor }>(`/doctors/${id}/toggle`, { method: 'PATCH' }),
  photo: (id: string, photo: string) =>
    apiRequest<{ success: boolean; doctor: Doctor }>(`/doctors/${id}/photo`, {
      method: 'PATCH',
      body: JSON.stringify({ photo }),
    }),
  assignDept: (id: string, department: string) =>
    apiRequest<{ success: boolean; doctor: Doctor }>(`/doctors/${id}/department`, {
      method: 'PATCH',
      body: JSON.stringify({ department }),
    }),
};

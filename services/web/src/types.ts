export type Specialty =
  | "General Medicine"
  | "Cardiology"
  | "Dermatology"
  | "Pediatrics"
  | "Orthopedics";

export interface Doctor {
  id: string;
  name: string;
  specialty: Specialty;
  qualifications: string;
  experience: number;
  rating: number;
  reviews: number;
  location: string;
  fee: number;
  photo: string;
  bio: string;
  availableDays: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Appointment {
  id: string;
  userId: string;
  doctorId: string;
  date: string;
  time: string;
  status: "confirmed" | "cancelled";
  createdAt: string;
  doctor: Doctor;
}

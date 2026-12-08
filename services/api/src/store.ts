import { Appointment, Doctor, User } from "./models";
import { doctors as doctorFixtures } from "./fixtures/doctors";

export const store = {
  doctors: doctorFixtures,
  users: new Map<string, User>(),
  appointments: new Map<string, Appointment>(),
  activeTokens: new Set<string>(),
};

export function resetStore(): void {
  store.users.clear();
  store.appointments.clear();
  store.activeTokens.clear();
}

export function findDoctor(id: string): Doctor | undefined {
  return store.doctors.find((doctor) => doctor.id === id);
}

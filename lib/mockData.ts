export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  gender: 'Male' | 'Female';
  location: string;
  availability: 'Available' | 'Busy' | 'Off Duty';
  phone: string;
  email: string;
  experience: number;
}

export interface Patient {
  id: string;
  name: string;
  phone: string;
  email?: string;
  age: number;
  gender: 'Male' | 'Female';
  queueNumber?: number;
  status: 'waiting' | 'with_doctor' | 'completed';
  priority: 'normal' | 'urgent';
  arrivalTime: Date;
  notes?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  date: Date;
  time: string;
  status: 'booked' | 'completed' | 'cancelled';
  type: 'consultation' | 'follow_up' | 'emergency';
  notes?: string;
}

export const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Michael Chen',
    specialization: 'Cardiology',
    gender: 'Male',
    location: 'Room 101',
    availability: 'Available',
    phone: '+1 (555) 123-4567',
    email: 'michael.chen@clinic.com',
    experience: 12
  },
  {
    id: '2',
    name: 'Dr. Sarah Williams',
    specialization: 'Pediatrics',
    gender: 'Female',
    location: 'Room 205',
    availability: 'Busy',
    phone: '+1 (555) 234-5678',
    email: 'sarah.williams@clinic.com',
    experience: 8
  },
  {
    id: '3',
    name: 'Dr. James Rodriguez',
    specialization: 'General Practice',
    gender: 'Male',
    location: 'Room 102',
    availability: 'Available',
    phone: '+1 (555) 345-6789',
    email: 'james.rodriguez@clinic.com',
    experience: 15
  },
  {
    id: '4',
    name: 'Dr. Emily Davis',
    specialization: 'Dermatology',
    gender: 'Female',
    location: 'Room 303',
    availability: 'Off Duty',
    phone: '+1 (555) 456-7890',
    email: 'emily.davis@clinic.com',
    experience: 6
  },
  {
    id: '5',
    name: 'Dr. Robert Johnson',
    specialization: 'Orthopedics',
    gender: 'Male',
    location: 'Room 201',
    availability: 'Available',
    phone: '+1 (555) 567-8901',
    email: 'robert.johnson@clinic.com',
    experience: 20
  }
];

export const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'John Smith',
    phone: '+1 (555) 111-2222',
    email: 'john.smith@email.com',
    age: 45,
    gender: 'Male',
    queueNumber: 1,
    status: 'waiting',
    priority: 'normal',
    arrivalTime: new Date(Date.now() - 30 * 60 * 1000),
    notes: 'Chest pain complaint'
  },
  {
    id: '2',
    name: 'Maria Garcia',
    phone: '+1 (555) 222-3333',
    age: 32,
    gender: 'Female',
    queueNumber: 2,
    status: 'with_doctor',
    priority: 'urgent',
    arrivalTime: new Date(Date.now() - 45 * 60 * 1000),
    notes: 'High fever and difficulty breathing'
  },
  {
    id: '3',
    name: 'David Brown',
    phone: '+1 (555) 333-4444',
    age: 28,
    gender: 'Male',
    queueNumber: 3,
    status: 'waiting',
    priority: 'normal',
    arrivalTime: new Date(Date.now() - 15 * 60 * 1000),
    notes: 'Routine checkup'
  },
  {
    id: '4',
    name: 'Lisa Thompson',
    phone: '+1 (555) 444-5555',
    age: 38,
    gender: 'Female',
    queueNumber: 4,
    status: 'waiting',
    priority: 'normal',
    arrivalTime: new Date(Date.now() - 10 * 60 * 1000),
    notes: 'Skin rash examination'
  }
];

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientId: '5',
    patientName: 'Alice Wilson',
    doctorId: '1',
    doctorName: 'Dr. Michael Chen',
    date: new Date(),
    time: '10:00 AM',
    status: 'booked',
    type: 'consultation',
    notes: 'Cardiac consultation follow-up'
  },
  {
    id: '2',
    patientId: '6',
    patientName: 'Robert Lee',
    doctorId: '2',
    doctorName: 'Dr. Sarah Williams',
    date: new Date(),
    time: '11:30 AM',
    status: 'completed',
    type: 'follow_up',
    notes: 'Vaccination follow-up'
  },
  {
    id: '3',
    patientId: '7',
    patientName: 'Emma Davis',
    doctorId: '3',
    doctorName: 'Dr. James Rodriguez',
    date: new Date(Date.now() + 24 * 60 * 60 * 1000),
    time: '2:00 PM',
    status: 'booked',
    type: 'consultation',
    notes: 'General health checkup'
  },
  {
    id: '4',
    patientId: '8',
    patientName: 'Michael Johnson',
    doctorId: '4',
    doctorName: 'Dr. Emily Davis',
    date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    time: '3:30 PM',
    status: 'booked',
    type: 'consultation',
    notes: 'Skin condition assessment'
  }
];
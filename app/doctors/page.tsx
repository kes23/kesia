"use client";

import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Plus, 
  Search,
  MapPin,
  Phone,
  Mail,
  User,
  Stethoscope,
  Edit,
  Trash2,
  GraduationCap
} from 'lucide-react';
import { mockDoctors, Doctor } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';

export default function DoctorManagement() {
  const [doctors, setDoctors] = useState<Doctor[]>(mockDoctors);
  const [searchTerm, setSearchTerm] = useState('');
  const [specializationFilter, setSpecializationFilter] = useState('all');
  const [availabilityFilter, setAvailabilityFilter] = useState('all');
  const [isAddDoctorOpen, setIsAddDoctorOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);

  const [newDoctor, setNewDoctor] = useState({
    name: '',
    specialization: '',
    gender: 'Male' as 'Male' | 'Female',
    location: '',
    phone: '',
    email: '',
    experience: '',
    availability: 'Available' as 'Available' | 'Busy' | 'Off Duty'
  });

  const { toast } = useToast();

  const specializations = Array.from(new Set(mockDoctors.map(d => d.specialization)));

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialization = specializationFilter === 'all' || doctor.specialization === specializationFilter;
    const matchesAvailability = availabilityFilter === 'all' || doctor.availability === availabilityFilter;
    return matchesSearch && matchesSpecialization && matchesAvailability;
  });

  const handleAddDoctor = () => {
    const doctor: Doctor = {
      id: Date.now().toString(),
      name: newDoctor.name,
      specialization: newDoctor.specialization,
      gender: newDoctor.gender,
      location: newDoctor.location,
      availability: newDoctor.availability,
      phone: newDoctor.phone,
      email: newDoctor.email,
      experience: parseInt(newDoctor.experience) || 0
    };

    if (editingDoctor) {
      setDoctors(doctors.map(d => d.id === editingDoctor.id ? { ...doctor, id: editingDoctor.id } : d));
      toast({
        title: "Doctor Updated",
        description: `${doctor.name}'s profile has been updated successfully.`,
      });
      setEditingDoctor(null);
    } else {
      setDoctors([...doctors, doctor]);
      toast({
        title: "Doctor Added",
        description: `${doctor.name} has been added to the system.`,
      });
    }

    setNewDoctor({
      name: '',
      specialization: '',
      gender: 'Male',
      location: '',
      phone: '',
      email: '',
      experience: '',
      availability: 'Available'
    });
    setIsAddDoctorOpen(false);
  };

  const updateAvailability = (doctorId: string, availability: 'Available' | 'Busy' | 'Off Duty') => {
    setDoctors(doctors.map(doctor => 
      doctor.id === doctorId ? { ...doctor, availability } : doctor
    ));

    const doctor = doctors.find(d => d.id === doctorId);
    if (doctor) {
      toast({
        title: "Availability Updated",
        description: `${doctor.name} is now ${availability.toLowerCase()}.`,
      });
    }
  };

  const deleteDoctor = (doctorId: string) => {
    const doctor = doctors.find(d => d.id === doctorId);
    setDoctors(doctors.filter(d => d.id !== doctorId));
    
    if (doctor) {
      toast({
        title: "Doctor Removed",
        description: `${doctor.name} has been removed from the system.`,
        variant: 'destructive'
      });
    }
  };

  const startEdit = (doctor: Doctor) => {
    setEditingDoctor(doctor);
    setNewDoctor({
      name: doctor.name,
      specialization: doctor.specialization,
      gender: doctor.gender,
      location: doctor.location,
      phone: doctor.phone,
      email: doctor.email,
      experience: doctor.experience.toString(),
      availability: doctor.availability
    });
    setIsAddDoctorOpen(true);
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'Available':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'Busy':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Off Duty':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const availableCount = doctors.filter(d => d.availability === 'Available').length;
  const busyCount = doctors.filter(d => d.availability === 'Busy').length;
  const offDutyCount = doctors.filter(d => d.availability === 'Off Duty').length;

  return (
    <Layout>
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Doctors</p>
                  <p className="text-2xl font-bold">{doctors.length}</p>
                </div>
                <Stethoscope className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Available</p>
                  <p className="text-2xl font-bold text-green-600">{availableCount}</p>
                </div>
                <User className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Busy</p>
                  <p className="text-2xl font-bold text-yellow-600">{busyCount}</p>
                </div>
                <User className="w-8 h-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Off Duty</p>
                  <p className="text-2xl font-bold text-gray-600">{offDutyCount}</p>
                </div>
                <User className="w-8 h-8 text-gray-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
              <CardTitle>Doctor Management</CardTitle>
              <Dialog open={isAddDoctorOpen} onOpenChange={(open) => {
                setIsAddDoctorOpen(open);
                if (!open) {
                  setEditingDoctor(null);
                  setNewDoctor({
                    name: '',
                    specialization: '',
                    gender: 'Male',
                    location: '',
                    phone: '',
                    email: '',
                    experience: '',
                    availability: 'Available'
                  });
                }
              }}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Doctor
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingDoctor ? 'Edit Doctor' : 'Add New Doctor'}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={newDoctor.name}
                        onChange={(e) => setNewDoctor({...newDoctor, name: e.target.value})}
                        placeholder="Dr. John Smith"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="specialization">Specialization</Label>
                        <Input
                          id="specialization"
                          value={newDoctor.specialization}
                          onChange={(e) => setNewDoctor({...newDoctor, specialization: e.target.value})}
                          placeholder="Cardiology"
                        />
                      </div>
                      <div>
                        <Label htmlFor="gender">Gender</Label>
                        <Select value={newDoctor.gender} onValueChange={(value: 'Male' | 'Female') => setNewDoctor({...newDoctor, gender: value})}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Male">Male</SelectItem>
                            <SelectItem value="Female">Female</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="location">Location/Room</Label>
                        <Input
                          id="location"
                          value={newDoctor.location}
                          onChange={(e) => setNewDoctor({...newDoctor, location: e.target.value})}
                          placeholder="Room 101"
                        />
                      </div>
                      <div>
                        <Label htmlFor="experience">Experience (Years)</Label>
                        <Input
                          id="experience"
                          type="number"
                          value={newDoctor.experience}
                          onChange={(e) => setNewDoctor({...newDoctor, experience: e.target.value})}
                          placeholder="10"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={newDoctor.phone}
                        onChange={(e) => setNewDoctor({...newDoctor, phone: e.target.value})}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={newDoctor.email}
                        onChange={(e) => setNewDoctor({...newDoctor, email: e.target.value})}
                        placeholder="doctor@clinic.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="availability">Availability</Label>
                      <Select value={newDoctor.availability} onValueChange={(value: 'Available' | 'Busy' | 'Off Duty') => setNewDoctor({...newDoctor, availability: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Available">Available</SelectItem>
                          <SelectItem value="Busy">Busy</SelectItem>
                          <SelectItem value="Off Duty">Off Duty</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button onClick={handleAddDoctor} className="w-full">
                      {editingDoctor ? 'Update Doctor' : 'Add Doctor'}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by name, specialization, or location"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <Select value={specializationFilter} onValueChange={setSpecializationFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="All Specializations" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specializations</SelectItem>
                  {specializations.map((spec) => (
                    <SelectItem key={spec} value={spec}>{spec}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="All Availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Availability</SelectItem>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Busy">Busy</SelectItem>
                  <SelectItem value="Off Duty">Off Duty</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Doctors Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDoctors.map((doctor) => (
                <Card key={doctor.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center">
                          <Stethoscope className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{doctor.name}</h3>
                          <p className="text-sm text-gray-600">{doctor.specialization}</p>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => startEdit(doctor)}
                        >
                          <Edit className="w-3 h-3" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => deleteDoctor(doctor.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span>{doctor.location}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Phone className="w-4 h-4 mr-2" />
                        <span>{doctor.phone}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Mail className="w-4 h-4 mr-2" />
                        <span>{doctor.email}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <GraduationCap className="w-4 h-4 mr-2" />
                        <span>{doctor.experience} years experience</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <Badge className={getAvailabilityColor(doctor.availability)}>
                        {doctor.availability}
                      </Badge>

                      {doctor.availability !== 'Available' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateAvailability(doctor.id, 'Available')}
                          className="text-green-600 hover:text-green-700"
                        >
                          Set Available
                        </Button>
                      )}
                      {doctor.availability === 'Available' && (
                        <div className="space-x-1">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateAvailability(doctor.id, 'Busy')}
                            className="text-yellow-600 hover:text-yellow-700"
                          >
                            Busy
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateAvailability(doctor.id, 'Off Duty')}
                            className="text-gray-600 hover:text-gray-700"
                          >
                            Off Duty
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredDoctors.length === 0 && (
              <div className="text-center py-12">
                <Stethoscope className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No doctors found matching your criteria.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
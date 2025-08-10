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
import { Textarea } from '@/components/ui/textarea';
import { 
  Plus, 
  Search,
  Clock,
  AlertTriangle,
  CheckCircle,
  UserCheck,
  Phone,
  Edit,
  ArrowUp,
  ArrowDown
} from 'lucide-react';
import { mockPatients, Patient } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';

export default function QueueManagement() {
  const [patients, setPatients] = useState<Patient[]>(mockPatients);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [newPatient, setNewPatient] = useState({
    name: '',
    phone: '',
    email: '',
    age: '',
    gender: 'Male' as 'Male' | 'Female',
    priority: 'normal' as 'normal' | 'urgent',
    notes: ''
  });
  const [isAddPatientOpen, setIsAddPatientOpen] = useState(false);
  const { toast } = useToast();

  const filteredPatients = patients
    .filter(patient => {
      const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          patient.phone.includes(searchTerm);
      const matchesStatus = statusFilter === 'all' || patient.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      // Sort by priority first, then by queue number
      if (a.priority === 'urgent' && b.priority !== 'urgent') return -1;
      if (a.priority !== 'urgent' && b.priority === 'urgent') return 1;
      return (a.queueNumber || 0) - (b.queueNumber || 0);
    });

  const getNextQueueNumber = () => {
    const maxNumber = Math.max(...patients.map(p => p.queueNumber || 0));
    return maxNumber + 1;
  };

  const handleAddPatient = () => {
    const patient: Patient = {
      id: Date.now().toString(),
      name: newPatient.name,
      phone: newPatient.phone,
      email: newPatient.email,
      age: parseInt(newPatient.age),
      gender: newPatient.gender,
      queueNumber: getNextQueueNumber(),
      status: 'waiting',
      priority: newPatient.priority,
      arrivalTime: new Date(),
      notes: newPatient.notes
    };

    setPatients([...patients, patient]);
    setNewPatient({
      name: '',
      phone: '',
      email: '',
      age: '',
      gender: 'Male',
      priority: 'normal',
      notes: ''
    });
    setIsAddPatientOpen(false);

    toast({
      title: "Patient Added",
      description: `${patient.name} has been added to the queue with number ${patient.queueNumber}.`,
    });
  };

  const updatePatientStatus = (patientId: string, newStatus: 'waiting' | 'with_doctor' | 'completed') => {
    setPatients(patients.map(patient => 
      patient.id === patientId ? { ...patient, status: newStatus } : patient
    ));

    const patient = patients.find(p => p.id === patientId);
    if (patient) {
      toast({
        title: "Status Updated",
        description: `${patient.name}'s status has been updated to ${newStatus.replace('_', ' ')}.`,
      });
    }
  };

  const changePriority = (patientId: string, priority: 'normal' | 'urgent') => {
    setPatients(patients.map(patient => 
      patient.id === patientId ? { ...patient, priority } : patient
    ));

    const patient = patients.find(p => p.id === patientId);
    if (patient) {
      toast({
        title: "Priority Updated",
        description: `${patient.name} has been marked as ${priority}.`,
        variant: priority === 'urgent' ? 'destructive' : 'default'
      });
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'waiting':
        return <Clock className="w-4 h-4" />;
      case 'with_doctor':
        return <UserCheck className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string, priority: string) => {
    if (priority === 'urgent') return 'status-urgent';
    switch (status) {
      case 'waiting':
        return 'status-waiting';
      case 'with_doctor':
        return 'status-with-doctor';
      case 'completed':
        return 'status-completed';
      default:
        return 'status-waiting';
    }
  };

  const waitingCount = patients.filter(p => p.status === 'waiting').length;
  const withDoctorCount = patients.filter(p => p.status === 'with_doctor').length;
  const urgentCount = patients.filter(p => p.priority === 'urgent' && p.status !== 'completed').length;

  return (
    <Layout>
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Waiting</p>
                  <p className="text-2xl font-bold">{waitingCount}</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">With Doctor</p>
                  <p className="text-2xl font-bold">{withDoctorCount}</p>
                </div>
                <UserCheck className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Urgent Cases</p>
                  <p className="text-2xl font-bold text-red-600">{urgentCount}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Today</p>
                  <p className="text-2xl font-bold">{patients.length}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Controls */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
              <CardTitle>Patient Queue Management</CardTitle>
              <Dialog open={isAddPatientOpen} onOpenChange={setIsAddPatientOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Walk-in Patient
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add Walk-in Patient</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          value={newPatient.name}
                          onChange={(e) => setNewPatient({...newPatient, name: e.target.value})}
                          placeholder="Enter full name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={newPatient.phone}
                          onChange={(e) => setNewPatient({...newPatient, phone: e.target.value})}
                          placeholder="+1 (555) 123-4567"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="age">Age</Label>
                        <Input
                          id="age"
                          type="number"
                          value={newPatient.age}
                          onChange={(e) => setNewPatient({...newPatient, age: e.target.value})}
                          placeholder="25"
                        />
                      </div>
                      <div>
                        <Label htmlFor="gender">Gender</Label>
                        <Select value={newPatient.gender} onValueChange={(value: 'Male' | 'Female') => setNewPatient({...newPatient, gender: value})}>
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
                    <div>
                      <Label htmlFor="email">Email (Optional)</Label>
                      <Input
                        id="email"
                        type="email"
                        value={newPatient.email}
                        onChange={(e) => setNewPatient({...newPatient, email: e.target.value})}
                        placeholder="patient@email.com"
                      />
                    </div>
                    <div>
                      <Label htmlFor="priority">Priority</Label>
                      <Select value={newPatient.priority} onValueChange={(value: 'normal' | 'urgent') => setNewPatient({...newPatient, priority: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="normal">Normal</SelectItem>
                          <SelectItem value="urgent">Urgent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="notes">Notes</Label>
                      <Textarea
                        id="notes"
                        value={newPatient.notes}
                        onChange={(e) => setNewPatient({...newPatient, notes: e.target.value})}
                        placeholder="Any additional notes or symptoms"
                        rows={3}
                      />
                    </div>
                    <Button onClick={handleAddPatient} className="w-full">
                      Add to Queue
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by name or phone number"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="waiting">Waiting</SelectItem>
                  <SelectItem value="with_doctor">With Doctor</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              {filteredPatients.map((patient) => (
                <div key={patient.id} className="flex items-center justify-between p-4 bg-white border rounded-lg hover:shadow-sm transition-shadow">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white ${
                      patient.priority === 'urgent' ? 'bg-red-500' : 'bg-primary'
                    }`}>
                      {patient.queueNumber}
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <p className="font-medium text-gray-900">{patient.name}</p>
                        {patient.priority === 'urgent' && (
                          <AlertTriangle className="w-4 h-4 text-red-500" />
                        )}
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span className="flex items-center">
                          <Phone className="w-3 h-3 mr-1" />
                          {patient.phone}
                        </span>
                        <span>{patient.age} years, {patient.gender}</span>
                        <span>
                          Arrived {Math.round((Date.now() - patient.arrivalTime.getTime()) / (1000 * 60))} min ago
                        </span>
                      </div>
                      {patient.notes && (
                        <p className="text-xs text-gray-500 mt-1">{patient.notes}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Badge className={`${getStatusColor(patient.status, patient.priority)} flex items-center space-x-1`}>
                      {getStatusIcon(patient.status)}
                      <span className="capitalize">{patient.status.replace('_', ' ')}</span>
                    </Badge>

                    <div className="flex items-center space-x-2">
                      {/* Priority Controls */}
                      {patient.priority !== 'urgent' && patient.status !== 'completed' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => changePriority(patient.id, 'urgent')}
                          className="text-red-600 hover:text-red-700"
                        >
                          <ArrowUp className="w-3 h-3" />
                        </Button>
                      )}
                      {patient.priority === 'urgent' && patient.status !== 'completed' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => changePriority(patient.id, 'normal')}
                          className="text-gray-600 hover:text-gray-700"
                        >
                          <ArrowDown className="w-3 h-3" />
                        </Button>
                      )}

                      {/* Status Controls */}
                      {patient.status === 'waiting' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updatePatientStatus(patient.id, 'with_doctor')}
                        >
                          Call Patient
                        </Button>
                      )}
                      {patient.status === 'with_doctor' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updatePatientStatus(patient.id, 'completed')}
                          className="text-green-600 hover:text-green-700"
                        >
                          Complete
                        </Button>
                      )}
                      {patient.status === 'completed' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updatePatientStatus(patient.id, 'waiting')}
                        >
                          Requeue
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {filteredPatients.length === 0 && (
                <div className="text-center py-12">
                  <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No patients found matching your criteria.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
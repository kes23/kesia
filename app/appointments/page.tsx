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
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { 
  Plus, 
  Search, 
  Calendar as CalendarIcon,
  Clock,
  User,
  Stethoscope,
  Edit,
  Trash2,
  CheckCircle,
  X
} from 'lucide-react';
import { mockAppointments, mockDoctors, Appointment } from '@/lib/mockData';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function AppointmentManagement() {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<Appointment | null>(null);
  
  const [newAppointment, setNewAppointment] = useState({
    patientName: '',
    phone: '',
    doctorId: '',
    date: new Date(),
    time: '',
    type: 'consultation' as 'consultation' | 'follow_up' | 'emergency',
    notes: ''
  });

  const { toast } = useToast();

  const availableTimeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM'
  ];

  const filteredAppointments = appointments
    .filter(appointment => {
      const matchesSearch = appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || appointment.status === statusFilter;
      const matchesDate = !selectedDate || format(appointment.date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
      return matchesSearch && matchesStatus && matchesDate;
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  const handleBookAppointment = () => {
    const doctor = mockDoctors.find(d => d.id === newAppointment.doctorId);
    if (!doctor) return;

    const appointment: Appointment = {
      id: Date.now().toString(),
      patientId: Date.now().toString(),
      patientName: newAppointment.patientName,
      doctorId: newAppointment.doctorId,
      doctorName: doctor.name,
      date: newAppointment.date,
      time: newAppointment.time,
      status: 'booked',
      type: newAppointment.type,
      notes: newAppointment.notes
    };

    if (editingAppointment) {
      setAppointments(appointments.map(a => a.id === editingAppointment.id ? { ...appointment, id: editingAppointment.id, patientId: editingAppointment.patientId } : a));
      toast({
        title: "Appointment Updated",
        description: `Appointment for ${appointment.patientName} has been updated.`,
      });
      setEditingAppointment(null);
    } else {
      setAppointments([...appointments, appointment]);
      toast({
        title: "Appointment Booked",
        description: `Appointment booked for ${appointment.patientName} with ${doctor.name}.`,
      });
    }

    setNewAppointment({
      patientName: '',
      phone: '',
      doctorId: '',
      date: new Date(),
      time: '',
      type: 'consultation',
      notes: ''
    });
    setIsBookingOpen(false);
  };

  const updateAppointmentStatus = (appointmentId: string, status: 'booked' | 'completed' | 'cancelled') => {
    setAppointments(appointments.map(appointment => 
      appointment.id === appointmentId ? { ...appointment, status } : appointment
    ));

    const appointment = appointments.find(a => a.id === appointmentId);
    if (appointment) {
      toast({
        title: "Status Updated",
        description: `Appointment for ${appointment.patientName} has been ${status}.`,
        variant: status === 'cancelled' ? 'destructive' : 'default'
      });
    }
  };

  const deleteAppointment = (appointmentId: string) => {
    const appointment = appointments.find(a => a.id === appointmentId);
    setAppointments(appointments.filter(a => a.id !== appointmentId));
    
    if (appointment) {
      toast({
        title: "Appointment Deleted",
        description: `Appointment for ${appointment.patientName} has been deleted.`,
        variant: 'destructive'
      });
    }
  };

  const startEdit = (appointment: Appointment) => {
    setEditingAppointment(appointment);
    setNewAppointment({
      patientName: appointment.patientName,
      phone: '', // We don't have phone in appointment data
      doctorId: appointment.doctorId,
      date: new Date(appointment.date),
      time: appointment.time,
      type: appointment.type,
      notes: appointment.notes || ''
    });
    setIsBookingOpen(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'booked':
        return 'status-booked';
      case 'completed':
        return 'status-completed';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return 'status-booked';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'consultation':
        return 'bg-blue-100 text-blue-800';
      case 'follow_up':
        return 'bg-green-100 text-green-800';
      case 'emergency':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const bookedCount = appointments.filter(a => a.status === 'booked').length;
  const completedCount = appointments.filter(a => a.status === 'completed').length;
  const todayCount = appointments.filter(a => {
    const today = new Date();
    const appointmentDate = new Date(a.date);
    return appointmentDate.toDateString() === today.toDateString();
  }).length;

  return (
    <Layout>
      <div className="space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Today's Appointments</p>
                  <p className="text-2xl font-bold">{todayCount}</p>
                </div>
                <CalendarIcon className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Booked</p>
                  <p className="text-2xl font-bold">{bookedCount}</p>
                </div>
                <Clock className="w-8 h-8 text-yellow-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Completed</p>
                  <p className="text-2xl font-bold">{completedCount}</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Available Doctors</p>
                  <p className="text-2xl font-bold">{mockDoctors.filter(d => d.availability === 'Available').length}</p>
                </div>
                <Stethoscope className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
              <CardTitle>Appointment Management</CardTitle>
              <Dialog open={isBookingOpen} onOpenChange={(open) => {
                setIsBookingOpen(open);
                if (!open) {
                  setEditingAppointment(null);
                  setNewAppointment({
                    patientName: '',
                    phone: '',
                    doctorId: '',
                    date: new Date(),
                    time: '',
                    type: 'consultation',
                    notes: ''
                  });
                }
              }}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Book Appointment
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>{editingAppointment ? 'Edit Appointment' : 'Book New Appointment'}</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="patientName">Patient Name</Label>
                      <Input
                        id="patientName"
                        value={newAppointment.patientName}
                        onChange={(e) => setNewAppointment({...newAppointment, patientName: e.target.value})}
                        placeholder="Enter patient name"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={newAppointment.phone}
                        onChange={(e) => setNewAppointment({...newAppointment, phone: e.target.value})}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>

                    <div>
                      <Label htmlFor="doctor">Select Doctor</Label>
                      <Select value={newAppointment.doctorId} onValueChange={(value) => setNewAppointment({...newAppointment, doctorId: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose a doctor" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockDoctors.filter(d => d.availability === 'Available').map((doctor) => (
                            <SelectItem key={doctor.id} value={doctor.id}>
                              <div className="flex items-center space-x-2">
                                <span>{doctor.name}</span>
                                <span className="text-sm text-gray-500">({doctor.specialization})</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label>Date</Label>
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !newAppointment.date && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {newAppointment.date ? format(newAppointment.date, "MMM d, yyyy") : "Pick date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0">
                            <Calendar
                              mode="single"
                              selected={newAppointment.date}
                              onSelect={(date) => date && setNewAppointment({...newAppointment, date})}
                              disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                              initialFocus
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div>
                        <Label htmlFor="time">Time</Label>
                        <Select value={newAppointment.time} onValueChange={(value) => setNewAppointment({...newAppointment, time: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select time" />
                          </SelectTrigger>
                          <SelectContent>
                            {availableTimeSlots.map((time) => (
                              <SelectItem key={time} value={time}>{time}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="type">Appointment Type</Label>
                      <Select value={newAppointment.type} onValueChange={(value: 'consultation' | 'follow_up' | 'emergency') => setNewAppointment({...newAppointment, type: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="consultation">Consultation</SelectItem>
                          <SelectItem value="follow_up">Follow-up</SelectItem>
                          <SelectItem value="emergency">Emergency</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="notes">Notes</Label>
                      <Textarea
                        id="notes"
                        value={newAppointment.notes}
                        onChange={(e) => setNewAppointment({...newAppointment, notes: e.target.value})}
                        placeholder="Any additional notes"
                        rows={3}
                      />
                    </div>

                    <Button onClick={handleBookAppointment} className="w-full">
                      {editingAppointment ? 'Update Appointment' : 'Book Appointment'}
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
                  placeholder="Search by patient or doctor name"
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
                  <SelectItem value="booked">Booked</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full sm:w-48 justify-start text-left font-normal",
                      !selectedDate && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {selectedDate ? format(selectedDate, "MMM d, yyyy") : "Filter by date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    initialFocus
                  />
                  <div className="p-3 border-t">
                    <Button 
                      variant="outline" 
                      className="w-full" 
                      onClick={() => setSelectedDate(undefined)}
                    >
                      Clear Filter
                    </Button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>

            {/* Appointments List */}
            <div className="space-y-4">
              {filteredAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-4 bg-white border rounded-lg hover:shadow-sm transition-shadow">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center">
                      <User className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <p className="font-medium text-gray-900">{appointment.patientName}</p>
                        <Badge className={getTypeColor(appointment.type)}>
                          {appointment.type.replace('_', ' ')}
                        </Badge>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span className="flex items-center">
                          <Stethoscope className="w-3 h-3 mr-1" />
                          {appointment.doctorName}
                        </span>
                        <span className="flex items-center">
                          <CalendarIcon className="w-3 h-3 mr-1" />
                          {format(new Date(appointment.date), 'MMM d, yyyy')}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {appointment.time}
                        </span>
                      </div>
                      {appointment.notes && (
                        <p className="text-xs text-gray-500 mt-1">{appointment.notes}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <Badge className={getStatusColor(appointment.status)}>
                      {appointment.status}
                    </Badge>

                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => startEdit(appointment)}
                      >
                        <Edit className="w-3 h-3" />
                      </Button>

                      {appointment.status === 'booked' && (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateAppointmentStatus(appointment.id, 'completed')}
                            className="text-green-600 hover:text-green-700"
                          >
                            <CheckCircle className="w-3 h-3" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateAppointmentStatus(appointment.id, 'cancelled')}
                            className="text-red-600 hover:text-red-700"
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </>
                      )}

                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteAppointment(appointment.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}

              {filteredAppointments.length === 0 && (
                <div className="text-center py-12">
                  <CalendarIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600">No appointments found matching your criteria.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
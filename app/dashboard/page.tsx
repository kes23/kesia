"use client";

import React, { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  Calendar, 
  UserCheck, 
  Clock,
  AlertCircle,
  CheckCircle,
  TrendingUp,
  Activity
} from 'lucide-react';
import { mockPatients, mockAppointments, mockDoctors } from '@/lib/mockData';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalPatientsInQueue: 0,
    urgentPatients: 0,
    todayAppointments: 0,
    availableDoctors: 0,
    completedToday: 0,
    averageWaitTime: 0
  });

  useEffect(() => {
    // Calculate real-time stats
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const patientsInQueue = mockPatients.filter(p => p.status !== 'completed').length;
    const urgentInQueue = mockPatients.filter(p => p.priority === 'urgent' && p.status !== 'completed').length;
    const todaysAppointments = mockAppointments.filter(a => {
      const appointmentDate = new Date(a.date);
      appointmentDate.setHours(0, 0, 0, 0);
      return appointmentDate.getTime() === today.getTime();
    }).length;
    const availableDocs = mockDoctors.filter(d => d.availability === 'Available').length;
    const completedToday = mockAppointments.filter(a => a.status === 'completed').length;
    const avgWait = Math.round(mockPatients.reduce((acc, p) => {
      const waitTime = (Date.now() - p.arrivalTime.getTime()) / (1000 * 60);
      return acc + waitTime;
    }, 0) / mockPatients.length);

    setStats({
      totalPatientsInQueue: patientsInQueue,
      urgentPatients: urgentInQueue,
      todayAppointments: todaysAppointments,
      availableDoctors: availableDocs,
      completedToday: completedToday,
      averageWaitTime: avgWait
    });
  }, []);

  const recentActivities = [
    { id: 1, type: 'patient_arrived', message: 'John Smith joined the queue', time: '2 min ago', icon: Users },
    { id: 2, type: 'appointment_booked', message: 'New appointment booked for Emma Davis', time: '5 min ago', icon: Calendar },
    { id: 3, type: 'patient_completed', message: 'Robert Lee completed consultation', time: '8 min ago', icon: CheckCircle },
    { id: 4, type: 'urgent_patient', message: 'Maria Garcia marked as urgent', time: '12 min ago', icon: AlertCircle },
  ];

  const currentQueue = mockPatients
    .filter(p => p.status !== 'completed')
    .sort((a, b) => {
      if (a.priority === 'urgent' && b.priority !== 'urgent') return -1;
      if (a.priority !== 'urgent' && b.priority === 'urgent') return 1;
      return (a.queueNumber || 0) - (b.queueNumber || 0);
    })
    .slice(0, 5);

  const todaysAppointments = mockAppointments
    .filter(a => {
      const today = new Date();
      const appointmentDate = new Date(a.date);
      return appointmentDate.toDateString() === today.toDateString();
    })
    .slice(0, 4);

  return (
    <Layout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-primary to-sky-600 rounded-xl p-6 text-white">
          <h1 className="text-2xl font-bold mb-2">Good morning! 👋</h1>
          <p className="text-sky-100">Here's what's happening at your clinic today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Patients in Queue</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalPatientsInQueue}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Urgent Cases</p>
                  <p className="text-2xl font-bold text-red-600">{stats.urgentPatients}</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Today's Appointments</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.todayAppointments}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Available Doctors</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.availableDoctors}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <UserCheck className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Current Queue */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-semibold">Current Queue</CardTitle>
              <Button variant="outline" size="sm">View All</Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {currentQueue.map((patient) => (
                  <div key={patient.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                        {patient.queueNumber}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{patient.name}</p>
                        <p className="text-sm text-gray-600">{patient.phone}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge 
                        className={`${
                          patient.priority === 'urgent' ? 'status-urgent' : 
                          patient.status === 'with_doctor' ? 'status-with-doctor' : 'status-waiting'
                        }`}
                      >
                        {patient.priority === 'urgent' ? 'Urgent' : 
                         patient.status === 'with_doctor' ? 'With Doctor' : 'Waiting'}
                      </Badge>
                      <span className="text-sm text-gray-500">
                        {Math.round((Date.now() - patient.arrivalTime.getTime()) / (1000 * 60))} min
                      </span>
                    </div>
                  </div>
                ))}
                {currentQueue.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    <Users className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                    <p>No patients in queue</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <activity.icon className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Today's Appointments */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Today's Appointments</CardTitle>
            <Button variant="outline" size="sm">Manage All</Button>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {todaysAppointments.map((appointment) => (
                <div key={appointment.id} className="p-4 border rounded-lg hover:shadow-sm transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm">{appointment.time}</span>
                    <Badge className={`text-xs ${appointment.status === 'completed' ? 'status-completed' : 'status-booked'}`}>
                      {appointment.status}
                    </Badge>
                  </div>
                  <p className="font-medium text-gray-900 mb-1">{appointment.patientName}</p>
                  <p className="text-sm text-gray-600">{appointment.doctorName}</p>
                  <p className="text-xs text-gray-500 mt-1">{appointment.type}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
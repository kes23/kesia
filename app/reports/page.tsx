"use client";

import React from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  TrendingUp, 
  Users, 
  Calendar, 
  Clock,
  Download,
  BarChart3,
  PieChart,
  Activity
} from 'lucide-react';
import { mockPatients, mockAppointments, mockDoctors } from '@/lib/mockData';

export default function Reports() {
  // Calculate statistics
  const today = new Date();
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  
  const todayStats = {
    appointments: mockAppointments.filter(a => 
      new Date(a.date).toDateString() === today.toDateString()
    ).length,
    completedAppointments: mockAppointments.filter(a => 
      new Date(a.date).toDateString() === today.toDateString() && a.status === 'completed'
    ).length,
    patientsInQueue: mockPatients.filter(p => p.status !== 'completed').length,
    averageWaitTime: Math.round(
      mockPatients.reduce((acc, p) => {
        const waitTime = (Date.now() - p.arrivalTime.getTime()) / (1000 * 60);
        return acc + waitTime;
      }, 0) / mockPatients.length
    )
  };

  const monthlyStats = {
    totalAppointments: mockAppointments.length,
    completedAppointments: mockAppointments.filter(a => a.status === 'completed').length,
    cancelledAppointments: mockAppointments.filter(a => a.status === 'cancelled').length,
    noShowRate: '5%' // Mock data
  };

  const doctorStats = mockDoctors.map(doctor => {
    const doctorAppointments = mockAppointments.filter(a => a.doctorId === doctor.id);
    const completedAppointments = doctorAppointments.filter(a => a.status === 'completed');
    
    return {
      id: doctor.id,
      name: doctor.name,
      specialization: doctor.specialization,
      totalAppointments: doctorAppointments.length,
      completedAppointments: completedAppointments.length,
      completionRate: doctorAppointments.length > 0 
        ? Math.round((completedAppointments.length / doctorAppointments.length) * 100) 
        : 0
    };
  }).sort((a, b) => b.totalAppointments - a.totalAppointments);

  const appointmentTypes = {
    consultation: mockAppointments.filter(a => a.type === 'consultation').length,
    followUp: mockAppointments.filter(a => a.type === 'follow_up').length,
    emergency: mockAppointments.filter(a => a.type === 'emergency').length
  };

  const handleExportReport = (reportType: string) => {
    // In a real app, this would generate and download a report
    console.log(`Exporting ${reportType} report...`);
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
            <p className="text-gray-600">Comprehensive insights into clinic operations</p>
          </div>
          <div className="flex gap-2">
            <Select defaultValue="monthly">
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
                <SelectItem value="yearly">Yearly</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Today's Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="w-5 h-5 mr-2" />
              Today's Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <Calendar className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-blue-600">{todayStats.appointments}</p>
                <p className="text-sm text-gray-600">Total Appointments</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-green-600">{todayStats.completedAppointments}</p>
                <p className="text-sm text-gray-600">Completed</p>
              </div>
              <div className="text-center p-4 bg-yellow-50 rounded-lg">
                <Users className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-yellow-600">{todayStats.patientsInQueue}</p>
                <p className="text-sm text-gray-600">Patients in Queue</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <Clock className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <p className="text-2xl font-bold text-purple-600">{todayStats.averageWaitTime}m</p>
                <p className="text-sm text-gray-600">Avg Wait Time</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Statistics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Monthly Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Total Appointments</span>
                  <span className="text-lg font-semibold">{monthlyStats.totalAppointments}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Completed</span>
                  <span className="text-lg font-semibold text-green-600">{monthlyStats.completedAppointments}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Cancelled</span>
                  <span className="text-lg font-semibold text-red-600">{monthlyStats.cancelledAppointments}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">No-Show Rate</span>
                  <span className="text-lg font-semibold text-orange-600">{monthlyStats.noShowRate}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <PieChart className="w-5 h-5 mr-2" />
                Appointment Types
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Consultations</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-blue-500 rounded"></div>
                    <span className="text-lg font-semibold">{appointmentTypes.consultation}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Follow-ups</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span className="text-lg font-semibold">{appointmentTypes.followUp}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Emergency</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 bg-red-500 rounded"></div>
                    <span className="text-lg font-semibold">{appointmentTypes.emergency}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Doctor Performance */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Doctor Performance</CardTitle>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => handleExportReport('doctor-performance')}
            >
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Doctor</th>
                    <th className="text-left py-3 px-4">Specialization</th>
                    <th className="text-right py-3 px-4">Total Appointments</th>
                    <th className="text-right py-3 px-4">Completed</th>
                    <th className="text-right py-3 px-4">Completion Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {doctorStats.map((doctor) => (
                    <tr key={doctor.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="font-medium text-gray-900">{doctor.name}</div>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{doctor.specialization}</td>
                      <td className="py-3 px-4 text-right font-medium">{doctor.totalAppointments}</td>
                      <td className="py-3 px-4 text-right text-green-600">{doctor.completedAppointments}</td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <div className="w-16 h-2 bg-gray-200 rounded-full">
                            <div 
                              className="h-full bg-primary rounded-full" 
                              style={{ width: `${doctor.completionRate}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{doctor.completionRate}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Report Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button 
                variant="outline" 
                className="h-16 flex-col space-y-1"
                onClick={() => handleExportReport('daily-summary')}
              >
                <Calendar className="w-5 h-5" />
                <span className="text-sm">Daily Summary</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-16 flex-col space-y-1"
                onClick={() => handleExportReport('patient-queue')}
              >
                <Users className="w-5 h-5" />
                <span className="text-sm">Queue Report</span>
              </Button>
              <Button 
                variant="outline" 
                className="h-16 flex-col space-y-1"
                onClick={() => handleExportReport('financial')}
              >
                <TrendingUp className="w-5 h-5" />
                <span className="text-sm">Financial Report</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </Layout>
  );
}
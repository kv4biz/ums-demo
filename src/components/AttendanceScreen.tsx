import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Calendar } from './ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Calendar as CalendarIcon, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Download
} from 'lucide-react';

export function AttendanceScreen() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedCourse, setSelectedCourse] = useState<string>('all');

  // Mock attendance data
  const attendanceStats = {
    totalClasses: 45,
    attended: 38,
    absent: 7,
    percentage: 84.4,
    required: 75
  };

  const recentAttendance = [
    {
      id: 1,
      course: 'Computer Science 101',
      date: '2025-01-08',
      time: '09:00 AM',
      status: 'present',
      duration: '2 hours'
    },
    {
      id: 2,
      course: 'Mathematics 201',
      date: '2025-01-08',
      time: '02:00 PM',
      status: 'present',
      duration: '1.5 hours'
    },
    {
      id: 3,
      course: 'Physics 150',
      date: '2025-01-07',
      time: '10:00 AM',
      status: 'absent',
      duration: '2 hours'
    },
    {
      id: 4,
      course: 'English 101',
      date: '2025-01-07',
      time: '03:00 PM',
      status: 'present',
      duration: '1 hour'
    },
    {
      id: 5,
      course: 'Chemistry 120',
      date: '2025-01-06',
      time: '11:00 AM',
      status: 'late',
      duration: '2 hours'
    }
  ];

  const courseAttendance = [
    {
      course: 'Computer Science 101',
      code: 'CS101',
      attended: 12,
      total: 15,
      percentage: 80,
      status: 'good'
    },
    {
      course: 'Mathematics 201',
      code: 'MATH201',
      attended: 10,
      total: 12,
      percentage: 83.3,
      status: 'good'
    },
    {
      course: 'Physics 150',
      code: 'PHYS150',
      attended: 8,
      total: 10,
      percentage: 80,
      status: 'good'
    },
    {
      course: 'English 101',
      code: 'ENG101',
      attended: 6,
      total: 6,
      percentage: 100,
      status: 'excellent'
    },
    {
      course: 'Chemistry 120',
      code: 'CHEM120',
      attended: 2,
      total: 2,
      percentage: 100,
      status: 'excellent'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'present':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'absent':
        return <XCircle className="h-4 w-4 text-red-600" />;
      case 'late':
        return <AlertCircle className="h-4 w-4 text-yellow-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'present':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Present</Badge>;
      case 'absent':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Absent</Badge>;
      case 'late':
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Late</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 75) return 'text-blue-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Attendance Tracking</h1>
          <p className="text-muted-foreground">Monitor your class attendance and performance</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-muted-foreground">Total Classes</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-semibold">{attendanceStats.totalClasses}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="text-sm text-muted-foreground">Attended</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-semibold text-green-600">{attendanceStats.attended}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <XCircle className="h-4 w-4 text-red-600" />
              <span className="text-sm text-muted-foreground">Missed</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-semibold text-red-600">{attendanceStats.absent}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              {attendanceStats.percentage >= attendanceStats.required ? 
                <TrendingUp className="h-4 w-4 text-green-600" /> :
                <TrendingDown className="h-4 w-4 text-red-600" />
              }
              <span className="text-sm text-muted-foreground">Attendance Rate</span>
            </div>
            <div className="mt-2">
              <div className={`text-2xl font-semibold ${getAttendanceColor(attendanceStats.percentage)}`}>
                {attendanceStats.percentage}%
              </div>
              <Progress 
                value={attendanceStats.percentage} 
                className="mt-2" 
              />
              <p className="text-xs text-muted-foreground mt-1">
                Minimum required: {attendanceStats.required}%
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="courses">By Course</TabsTrigger>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 mb-4">
                <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filter by course" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Courses</SelectItem>
                    <SelectItem value="cs101">Computer Science 101</SelectItem>
                    <SelectItem value="math201">Mathematics 201</SelectItem>
                    <SelectItem value="phys150">Physics 150</SelectItem>
                    <SelectItem value="eng101">English 101</SelectItem>
                    <SelectItem value="chem120">Chemistry 120</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Course</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentAttendance.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell className="font-medium">{record.course}</TableCell>
                      <TableCell>{record.date}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-3 w-3 text-muted-foreground" />
                          <span>{record.time}</span>
                        </div>
                      </TableCell>
                      <TableCell>{record.duration}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(record.status)}
                          {getStatusBadge(record.status)}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="courses" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Course-wise Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {courseAttendance.map((course, index) => (
                  <div key={index} className="border rounded-lg p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4>{course.course}</h4>
                        <p className="text-sm text-muted-foreground">{course.code}</p>
                      </div>
                      <div className="text-right">
                        <div className={`text-lg font-semibold ${getAttendanceColor(course.percentage)}`}>
                          {course.percentage.toFixed(1)}%
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {course.attended}/{course.total} classes
                        </p>
                      </div>
                    </div>
                    <Progress value={course.percentage} />
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">
                        Classes attended: {course.attended}
                      </span>
                      <Badge 
                        variant={course.percentage >= 90 ? "default" : course.percentage >= 75 ? "secondary" : "destructive"}
                      >
                        {course.percentage >= 90 ? 'Excellent' : course.percentage >= 75 ? 'Good' : 'Poor'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="calendar" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Attendance Calendar</CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  className="rounded-md border"
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Selected Date Details</CardTitle>
              </CardHeader>
              <CardContent>
                {selectedDate ? (
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <CalendarIcon className="h-4 w-4" />
                      <span>{selectedDate.toDateString()}</span>
                    </div>
                    <div className="space-y-2">
                      <h4>Classes on this day:</h4>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between p-2 border rounded">
                          <span>Computer Science 101</span>
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Present</Badge>
                        </div>
                        <div className="flex items-center justify-between p-2 border rounded">
                          <span>Mathematics 201</span>
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Present</Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-foreground">Select a date to view details</p>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                  <Download className="h-6 w-6 mb-2" />
                  Monthly Report
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                  <Download className="h-6 w-6 mb-2" />
                  Semester Report
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                  <Download className="h-6 w-6 mb-2" />
                  Course-wise Report
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                  <Download className="h-6 w-6 mb-2" />
                  Detailed Analytics
                </Button>
              </div>

              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                  <span className="font-medium text-yellow-800">Attendance Warning</span>
                </div>
                <p className="text-yellow-700 text-sm">
                  Your overall attendance is currently at {attendanceStats.percentage}%. 
                  You need to maintain at least {attendanceStats.required}% to meet the minimum requirement.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Calendar } from "./ui/calendar";
import { Calendar as CalendarIcon, CheckCircle, XCircle, AlertCircle, Download } from "lucide-react";

// ✅ Schedule courses from earlier (reused)
const enrolledCourses = [
  { code: "GST202", title: "Peace and Conflict Resolution", days: 1 },
  { code: "MTH202", title: "Mathematical Methods II", days: 2 },
  { code: "CSC202", title: "Programming II (OOP)", days: 2 },
  { code: "CSC204", title: "Data Structures and Algorithms", days: 2 },
  { code: "CSC206", title: "Computer Architecture", days: 1 },
  { code: "CSC208", title: "Operating Systems I", days: 2 },
  { code: "STA222", title: "Probability II / Statistics", days: 1 },
];

// ✅ Calculate total classes for 8 weeks
const courseAttendance = enrolledCourses.map((c) => {
  const total = c.days * 8; // weeks × days per week
  return {
    course: c.title,
    code: c.code,
    attended: total, // adjust later after distributing absences
    total,
    percentage: 100,
  };
});

// ✅ Distribute only 5 absences total across courses
let remainingAbsences = 5;
for (let i = 0; i < courseAttendance.length && remainingAbsences > 0; i++) {
  const miss = Math.min(1, remainingAbsences); // 1 absence per some courses
  courseAttendance[i].attended -= miss;
  remainingAbsences -= miss;
}

// ✅ Recalculate percentages
courseAttendance.forEach((c) => {
  c.percentage = (c.attended / c.total) * 100;
});

// ✅ Global stats
const totalClasses = courseAttendance.reduce((sum, c) => sum + c.total, 0);
const totalAttended = courseAttendance.reduce((sum, c) => sum + c.attended, 0);
const totalMissed = totalClasses - totalAttended;
const attendanceRate = (totalAttended / totalClasses) * 100;

export function AttendanceScreen() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const getAttendanceColor = (percentage: number) => {
    if (percentage >= 90) return "text-green-600";
    if (percentage >= 75) return "text-blue-600";
    if (percentage >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Attendance Tracking</h1>
          <p className="text-muted-foreground">Monitor your class attendance</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">Total Classes</span>
            </div>
            <div className="mt-2 text-2xl font-semibold">{totalClasses}</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <span className="text-sm text-muted-foreground">Attended</span>
            </div>
            <div className="mt-2 text-2xl font-semibold text-green-600">{totalAttended}</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <XCircle className="h-4 w-4 text-red-600" />
              <span className="text-sm text-muted-foreground">Missed</span>
            </div>
            <div className="mt-2 text-2xl font-semibold text-red-600">{totalMissed}</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">Attendance Rate</span>
            </div>
            <div className={`mt-2 text-2xl font-semibold ${getAttendanceColor(attendanceRate)}`}>{attendanceRate.toFixed(1)}%</div>
            <Progress value={attendanceRate} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">Required: 75%</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="courses" className="space-y-4">
        <TabsList>
          <TabsTrigger value="courses">By Course</TabsTrigger>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        {/* By Course */}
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
                        <div className={`text-lg font-semibold ${getAttendanceColor(course.percentage)}`}>{course.percentage.toFixed(1)}%</div>
                        <p className="text-sm text-muted-foreground">
                          {course.attended}/{course.total} classes
                        </p>
                      </div>
                    </div>
                    <Progress value={course.percentage} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Calendar View */}
        <TabsContent value="calendar" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Attendance Calendar</CardTitle>
              </CardHeader>
              <CardContent>
                <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} className="rounded-md border" />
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
                      <div className="flex items-center justify-between p-2 border rounded">
                        <span>Example Course</span>
                        <Badge className="bg-green-100 text-green-800">Present</Badge>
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

        {/* Reports */}
        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                  <Download className="h-6 w-6 mb-2" />
                  Course-wise Report
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                  <Download className="h-6 w-6 mb-2" />
                  Semester Report
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center">
                  <Download className="h-6 w-6 mb-2" />
                  All-time Report
                </Button>
              </div>

              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                  <span className="font-medium text-yellow-800">Attendance Warning</span>
                </div>
                <p className="text-yellow-700 text-sm">
                  Your overall attendance is currently at {attendanceRate.toFixed(1)}%. You need to maintain at least 75% to meet the requirement.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

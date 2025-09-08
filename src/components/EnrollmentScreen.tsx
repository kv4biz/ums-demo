import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Clock, Check, BookOpen, Ban } from "lucide-react";

export function EnrollmentScreen() {
  const enrolledCourses = [
    {
      id: 1,
      name: "Peace & Conflict Resolution",
      code: "GST202",
      instructor: "Dr. Musa",
      credits: 2,
      schedule: "Mon • 8:00–10:00 AM",
      status: "Enrolled",
    },
    {
      id: 2,
      name: "Mathematical Methods II",
      code: "MTH202",
      instructor: "Prof. Bello",
      credits: 3,
      schedule: "Tue, Thu • 9:00–10:30 AM",
      status: "Enrolled",
    },
    {
      id: 3,
      name: "Computer Programming II (OOP)",
      code: "CSC202",
      instructor: "Dr. Okafor",
      credits: 3,
      schedule: "Mon, Wed • 11:00 AM–12:30 PM",
      status: "Enrolled",
    },
    {
      id: 4,
      name: "Data Structures & Algorithms",
      code: "CSC204",
      instructor: "Dr. Akinwale",
      credits: 3,
      schedule: "Tue, Thu • 2:00–3:30 PM",
      status: "Enrolled",
    },
    {
      id: 5,
      name: "Computer Organization & Architecture",
      code: "CSC206",
      instructor: "Prof. Ibrahim",
      credits: 3,
      schedule: "Fri • 10:00 AM–1:00 PM",
      status: "Enrolled",
    },
    {
      id: 6,
      name: "Operating Systems",
      code: "CSC208",
      instructor: "Dr. Chukwu",
      credits: 3,
      schedule: "Wed, Fri • 8:00–9:30 AM",
      status: "Enrolled",
    },
    {
      id: 7,
      name: "Probability II / Statistics",
      code: "STA222",
      instructor: "Dr. Hassan",
      credits: 3,
      schedule: "Thu • 11:00 AM–1:00 PM",
      status: "Enrolled",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Course Enrollment</h1>
          <p className="text-muted-foreground">View your enrolled courses for the semester</p>
        </div>
        <Badge variant="secondary">Current Credits: 19/19</Badge>
      </div>

      <Tabs defaultValue="enrolled" className="w-full">
        <TabsList>
          <TabsTrigger value="enrolled">My Courses</TabsTrigger>
          <TabsTrigger value="available" disabled>
            Available Courses
          </TabsTrigger>
        </TabsList>

        {/* My Courses */}
        <TabsContent value="enrolled" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {enrolledCourses.map((course) => (
              <Card key={course.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-lg">{course.name}</CardTitle>
                      <CardDescription className="flex items-center space-x-2 mt-1">
                        <span>{course.code}</span>
                        <span>•</span>
                        <span>{course.instructor}</span>
                        <span>•</span>
                        <span>{course.credits} Credits</span>
                      </CardDescription>
                    </div>
                    <Badge variant="default">
                      <Check className="h-3 w-3 mr-1" />
                      {course.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-2 text-sm mb-4">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{course.schedule}</span>
                  </div>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <BookOpen className="h-4 w-4 mr-2" />
                      Course Materials
                    </Button>
                    <Button variant="outline" size="sm" className="text-red-600 border-red-600">
                      Drop Course
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Disabled Available Courses */}
        <TabsContent value="available">
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <Ban className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold">Available Courses Disabled</h3>
              <p className="text-muted-foreground">Course enrollment for this semester is currently closed.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

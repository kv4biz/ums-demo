import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { BookOpen, Calendar, Clock, TrendingUp, Award, AlertCircle } from "lucide-react";

export function DashboardScreen() {
  const quickStats = [
    { title: "Enrolled Courses", value: "7", icon: BookOpen, color: "text-blue-600" },
    { title: "Upcoming Assignments", value: "4", icon: Clock, color: "text-orange-600" },
    { title: "Cumulative GPA", value: "3.7", icon: TrendingUp, color: "text-green-600" },
    { title: "Credits Completed", value: "56", icon: Award, color: "text-purple-600" },
  ];

  // 200L Second Semester (from academic history)
  const allCourses = [
    { id: 1, name: "Peace & Conflict Resolution", code: "GST202", progress: 70, instructor: "Dr. Musa" },
    { id: 2, name: "Mathematical Methods II", code: "MTH202", progress: 82, instructor: "Prof. Bello" },
    { id: 3, name: "Computer Programming II (OOP)", code: "CSC202", progress: 88, instructor: "Dr. Okafor" },
    { id: 4, name: "Data Structures & Algorithms", code: "CSC204", progress: 92, instructor: "Dr. Akinwale" },
    { id: 5, name: "Computer Organization & Architecture", code: "CSC206", progress: 85, instructor: "Prof. Ibrahim" },
    { id: 6, name: "Operating Systems", code: "CSC208", progress: 90, instructor: "Dr. Chukwu" },
    { id: 7, name: "Probability II / Statistics", code: "STA222", progress: 78, instructor: "Dr. Hassan" },
  ];

  // Show only 4 courses first
  const [showAll, setShowAll] = useState(false);
  const displayedCourses = showAll ? allCourses : allCourses.slice(0, 4);

  const upcomingEvents = [
    { title: "Mathematics Quiz", date: "Today, 2:00 PM", type: "quiz" },
    { title: "Physics Lab", date: "Friday, 10:00 AM", type: "lab" },
    { title: "Office Hours - Dr. Smith", date: "Monday, 3:00 PM", type: "meeting" },
  ];

  const recentActivity = [
    {
      title: "Assignment submitted successfully",
      details: "CSC202 - OOP Project • 2 hours ago",
      icon: Award,
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      title: "New course material available",
      details: "CSC204 - Lecture Notes • 1 day ago",
      icon: BookOpen,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Grade updated",
      details: "MTH202 - Quiz 2: A • 2 days ago",
      icon: AlertCircle,
      color: "text-orange-600",
      bg: "bg-orange-100",
    },
    {
      title: "Attended seminar",
      details: "AI in Education • 3 days ago",
      icon: Calendar,
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Welcome back, John!</h1>
          <p className="text-muted-foreground">Here's what's happening with your studies today.</p>
        </div>
        <Button>
          <Calendar className="h-4 w-4 mr-2" />
          View Schedule
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center space-x-2">
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                  <div>
                    <p className="text-2xl font-medium">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
            <CardDescription>Don't miss these important dates</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-muted/50">
                <div className="h-2 w-2 rounded-full bg-primary"></div>
                <div className="flex-1">
                  <p className="font-medium">{event.title}</p>
                  <p className="text-sm text-muted-foreground">{event.date}</p>
                </div>
                <Badge variant="outline" className="capitalize">
                  {event.type}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest academic activities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div key={index} className="flex items-center space-x-4">
                  <div className={`h-10 w-10 rounded-full ${activity.bg} flex items-center justify-center`}>
                    <Icon className={`h-5 w-5 ${activity.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">{activity.title}</p>
                    <p className="text-sm text-muted-foreground">{activity.details}</p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Current Courses (moved to last card) */}
      <Card>
        <CardHeader>
          <CardTitle>Current Courses</CardTitle>
          <CardDescription>Your enrolled courses and progress</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {displayedCourses.map((course) => (
            <div key={course.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">{course.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {course.code} • {course.instructor}
                  </p>
                </div>
                <Badge variant="secondary">{course.progress}%</Badge>
              </div>
              <Progress value={course.progress} className="h-2" />
            </div>
          ))}
          <Button variant="outline" className="w-full mt-4" onClick={() => setShowAll(!showAll)}>
            {showAll ? "Show Less" : "View All Courses"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  TrendingUp,
  Users,
  Award,
  AlertCircle
} from 'lucide-react';

export function DashboardScreen() {
  const quickStats = [
    { title: 'Enrolled Courses', value: '6', icon: BookOpen, color: 'text-blue-600' },
    { title: 'Upcoming Assignments', value: '4', icon: Clock, color: 'text-orange-600' },
    { title: 'Current GPA', value: '3.75', icon: TrendingUp, color: 'text-green-600' },
    { title: 'Credits Completed', value: '45', icon: Award, color: 'text-purple-600' },
  ];

  const recentCourses = [
    { id: 1, name: 'Advanced Mathematics', code: 'MATH301', progress: 75, instructor: 'Dr. Smith' },
    { id: 2, name: 'Computer Science Fundamentals', code: 'CS101', progress: 90, instructor: 'Prof. Johnson' },
    { id: 3, name: 'Physics II', code: 'PHYS202', progress: 60, instructor: 'Dr. Williams' },
  ];

  const upcomingEvents = [
    { title: 'Mathematics Quiz', date: 'Today, 2:00 PM', type: 'quiz' },
    { title: 'CS Assignment Due', date: 'Tomorrow, 11:59 PM', type: 'assignment' },
    { title: 'Physics Lab', date: 'Friday, 10:00 AM', type: 'lab' },
    { title: 'Office Hours - Dr. Smith', date: 'Monday, 3:00 PM', type: 'meeting' },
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
        {/* Current Courses */}
        <Card>
          <CardHeader>
            <CardTitle>Current Courses</CardTitle>
            <CardDescription>Your enrolled courses and progress</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentCourses.map((course) => (
              <div key={course.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">{course.name}</p>
                    <p className="text-sm text-muted-foreground">{course.code} • {course.instructor}</p>
                  </div>
                  <Badge variant="secondary">{course.progress}%</Badge>
                </div>
                <Progress value={course.progress} className="h-2" />
              </div>
            ))}
            <Button variant="outline" className="w-full mt-4">
              View All Courses
            </Button>
          </CardContent>
        </Card>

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
            <Button variant="outline" className="w-full mt-4">
              <Calendar className="h-4 w-4 mr-2" />
              View Full Calendar
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Your latest academic activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                <Award className="h-5 w-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Assignment submitted successfully</p>
                <p className="text-sm text-muted-foreground">CS101 - Data Structures Project • 2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium">New course material available</p>
                <p className="text-sm text-muted-foreground">MATH301 - Chapter 8 Notes • 1 day ago</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="h-10 w-10 rounded-full bg-orange-100 flex items-center justify-center">
                <AlertCircle className="h-5 w-5 text-orange-600" />
              </div>
              <div className="flex-1">
                <p className="font-medium">Grade updated</p>
                <p className="text-sm text-muted-foreground">PHYS202 - Lab Report #3: B+ • 2 days ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
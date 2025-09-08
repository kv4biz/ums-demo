import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar, Clock, MapPin, Users, ChevronLeft, ChevronRight, Plus, Filter, BookOpen } from "lucide-react";

// ✅ Replace static schedule with enrolled courses
const enrolledCourses = [
  {
    code: "GST202",
    title: "Peace and Conflict Resolution",
    units: 2,
    day: "Monday",
    time: "08:00 AM - 10:00 AM",
    type: "lecture",
    location: "Lecture Hall 1",
  },
  {
    code: "MTH202",
    title: "Mathematical Methods II",
    units: 3,
    day: "Tuesday",
    time: "09:00 AM - 10:30 AM",
    type: "lecture",
    location: "Science Block 3",
  },
  {
    code: "MTH202",
    title: "Mathematical Methods II",
    units: 3,
    day: "Thursday",
    time: "09:00 AM - 10:30 AM",
    type: "lecture",
    location: "Science Block 3",
  },
  { code: "CSC202", title: "Programming II (OOP)", units: 3, day: "Monday", time: "11:00 AM - 12:30 PM", type: "lecture", location: "Comp Sci Lab" },
  {
    code: "CSC202",
    title: "Programming II (OOP)",
    units: 3,
    day: "Wednesday",
    time: "11:00 AM - 12:30 PM",
    type: "lecture",
    location: "Comp Sci Lab",
  },
  {
    code: "CSC204",
    title: "Data Structures and Algorithms",
    units: 3,
    day: "Tuesday",
    time: "02:00 PM - 03:30 PM",
    type: "lecture",
    location: "Lecture Hall 2",
  },
  {
    code: "CSC204",
    title: "Data Structures and Algorithms",
    units: 3,
    day: "Thursday",
    time: "02:00 PM - 03:30 PM",
    type: "lecture",
    location: "Lecture Hall 2",
  },
  { code: "CSC206", title: "Computer Architecture", units: 3, day: "Friday", time: "10:00 AM - 01:00 PM", type: "lab", location: "Lab 5" },
  {
    code: "CSC208",
    title: "Operating Systems I",
    units: 3,
    day: "Wednesday",
    time: "08:00 AM - 09:30 AM",
    type: "lecture",
    location: "Comp Sci Block",
  },
  { code: "CSC208", title: "Operating Systems I", units: 3, day: "Friday", time: "08:00 AM - 09:30 AM", type: "lecture", location: "Comp Sci Block" },
  {
    code: "STA222",
    title: "Probability II / Statistics",
    units: 3,
    day: "Thursday",
    time: "11:00 AM - 01:00 PM",
    type: "lecture",
    location: "Science Block 1",
  },
];

// ✅ Deadlines
const deadlines = [
  { course: "CSC202", task: "OOP Assignment", due: "Mon 15 Sep, 11:59 PM", location: "Online Submission", type: "deadline" },
  { course: "STA222", task: "Midterm Exam", due: "Thu 18 Sep, 9:00 AM", location: "Lecture Hall 2", type: "exam" },
  { course: "CSC208", task: "Lab Report", due: "Fri 19 Sep, 6:00 PM", location: "Online Submission", type: "deadline" },
];

export function ScheduleScreen() {
  const [currentWeek, setCurrentWeek] = useState("current");
  const [viewMode, setViewMode] = useState("week");

  const timeSlots = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM"];

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  // Convert enrolledCourses into schedule by day/time
  const schedule = days.reduce((acc, day) => {
    acc[day] = enrolledCourses
      .filter((c) => c.day === day)
      .map((c) => ({
        time: c.time.split(" - ")[0],
        duration: 60,
        title: c.title,
        code: c.code,
        location: c.location,
        instructor: "TBD",
        type: c.type,
      }));
    return acc;
  }, {});

  const getEventColor = (type: string) => {
    switch (type) {
      case "lecture":
        return "bg-blue-100 border-blue-300 text-blue-800";
      case "lab":
        return "bg-green-100 border-green-300 text-green-800";
      case "study":
        return "bg-purple-100 border-purple-300 text-purple-800";
      case "office":
        return "bg-orange-100 border-orange-300 text-orange-800";
      case "review":
        return "bg-yellow-100 border-yellow-300 text-yellow-800";
      default:
        return "bg-gray-100 border-gray-300 text-gray-800";
    }
  };

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case "exam":
        return "📝";
      case "deadline":
        return "⏰";
      case "meeting":
        return "👥";
      default:
        return "📅";
    }
  };

  // ✅ Today’s schedule
  const today = new Date();
  const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const todayName = weekdays[today.getDay()];
  const todaySchedule = enrolledCourses.filter((c) => c.day === todayName);

  // ✅ Unique current courses
  const uniqueCourses = enrolledCourses.filter((v, i, arr) => arr.findIndex((c) => c.code === v.code) === i);

  return (
    <div className="p-6 space-y-6">
      {/* Header + controls */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Class Schedule</h1>
          <p className="text-muted-foreground">Manage your weekly class schedule and events</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={viewMode} onValueChange={setViewMode}>
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Week View</SelectItem>
              <SelectItem value="day">Day View</SelectItem>
              <SelectItem value="month">Month View</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Event
          </Button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Calendar */}
        <div className="flex-1">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Week of September 8-12, 2025</CardTitle>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="icon">
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-6 gap-px bg-border rounded-lg overflow-hidden">
                {/* Time header */}
                <div className="bg-muted p-3 font-medium text-center">Time</div>
                {days.map((day) => (
                  <div key={day} className="bg-muted p-3 font-medium text-center">
                    {day}
                  </div>
                ))}

                {/* Time rows */}
                {timeSlots.map((time) => (
                  <React.Fragment key={time}>
                    <div className="bg-background p-3 text-sm text-muted-foreground border-r">{time}</div>
                    {days.map((day) => {
                      const dayEvents = schedule[day] || [];
                      const eventAtTime = dayEvents.find((e) => e.time === time);
                      return (
                        <div key={`${day}-${time}`} className="bg-background p-1 min-h-[60px] relative">
                          {eventAtTime && (
                            <div className={`absolute inset-1 rounded p-2 border ${getEventColor(eventAtTime.type)}`}>
                              <div className="text-xs font-medium">{eventAtTime.code}</div>
                              <div className="text-xs truncate">{eventAtTime.title}</div>
                              <div className="text-xs flex items-center mt-1">
                                <MapPin className="h-3 w-3 mr-1" />
                                <span className="truncate">{eventAtTime.location}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="w-full lg:w-80 space-y-6">
          {/* Today’s Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Today's Schedule</span>
              </CardTitle>
              <CardDescription>
                {todayName}, {today.toDateString()}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {todaySchedule.length > 0 ? (
                todaySchedule.map((event, i) => (
                  <div key={i} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/50">
                    <div className="text-sm font-medium text-muted-foreground min-w-[60px]">{event.time}</div>
                    <div className="flex-1">
                      <p className="font-medium">{event.title}</p>
                      <p className="text-sm text-muted-foreground">{event.code}</p>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
                        <MapPin className="h-3 w-3" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                    <Badge variant="outline" className="capitalize">
                      {event.type}
                    </Badge>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground">No classes today 🎉</p>
              )}
            </CardContent>
          </Card>

          {/* Upcoming Deadlines */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>Upcoming Deadlines</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {deadlines.map((event, i) => (
                <div key={i} className="flex items-start space-x-3 p-3 rounded-lg border">
                  <div className="text-lg">{getEventTypeIcon(event.type)}</div>
                  <div className="flex-1">
                    <p className="font-medium">{event.task}</p>
                    <p className="text-sm text-muted-foreground">{event.due}</p>
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
                      <MapPin className="h-3 w-3" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

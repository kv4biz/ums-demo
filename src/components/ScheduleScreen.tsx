import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  ChevronLeft, 
  ChevronRight,
  Plus,
  Filter
} from 'lucide-react';

export function ScheduleScreen() {
  const [currentWeek, setCurrentWeek] = useState('current');
  const [viewMode, setViewMode] = useState('week');

  const timeSlots = [
    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', 
    '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', 
    '4:00 PM', '5:00 PM', '6:00 PM'
  ];

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

  const schedule = {
    'Monday': [
      {
        time: '9:00 AM',
        duration: 60,
        title: 'Advanced Mathematics',
        code: 'MATH301',
        location: 'Engineering Building - Room 204',
        instructor: 'Dr. Smith',
        type: 'lecture'
      },
      {
        time: '2:00 PM',
        duration: 90,
        title: 'Physics II Lab',
        code: 'PHYS202',
        location: 'Physics Lab - Room 101',
        instructor: 'Dr. Williams',
        type: 'lab'
      }
    ],
    'Tuesday': [
      {
        time: '11:00 AM',
        duration: 60,
        title: 'Computer Science Fundamentals',
        code: 'CS101',
        location: 'Computer Lab - Room 105',
        instructor: 'Prof. Johnson',
        type: 'lecture'
      },
      {
        time: '3:00 PM',
        duration: 60,
        title: 'Study Group - Mathematics',
        code: 'STUDY',
        location: 'Library - Room 301',
        instructor: 'Study Group',
        type: 'study'
      }
    ],
    'Wednesday': [
      {
        time: '9:00 AM',
        duration: 60,
        title: 'Advanced Mathematics',
        code: 'MATH301',
        location: 'Engineering Building - Room 204',
        instructor: 'Dr. Smith',
        type: 'lecture'
      },
      {
        time: '1:00 PM',
        duration: 90,
        title: 'Physics II',
        code: 'PHYS202',
        location: 'Physics Building - Room 201',
        instructor: 'Dr. Williams',
        type: 'lecture'
      }
    ],
    'Thursday': [
      {
        time: '11:00 AM',
        duration: 60,
        title: 'Computer Science Fundamentals',
        code: 'CS101',
        location: 'Computer Lab - Room 105',
        instructor: 'Prof. Johnson',
        type: 'lecture'
      },
      {
        time: '4:00 PM',
        duration: 60,
        title: 'Office Hours - Dr. Smith',
        code: 'OFFICE',
        location: 'Engineering Building - Room 210',
        instructor: 'Dr. Smith',
        type: 'office'
      }
    ],
    'Friday': [
      {
        time: '9:00 AM',
        duration: 60,
        title: 'Advanced Mathematics',
        code: 'MATH301',
        location: 'Engineering Building - Room 204',
        instructor: 'Dr. Smith',
        type: 'lecture'
      },
      {
        time: '2:00 PM',
        duration: 60,
        title: 'CS Assignment Review',
        code: 'CS101',
        location: 'Computer Lab - Room 105',
        instructor: 'Prof. Johnson',
        type: 'review'
      }
    ]
  };

  const upcomingEvents = [
    {
      title: 'Mathematics Quiz',
      time: 'Today, 2:00 PM',
      location: 'Engineering Building - Room 204',
      type: 'exam'
    },
    {
      title: 'CS Assignment Due',
      time: 'Tomorrow, 11:59 PM',
      location: 'Online Submission',
      type: 'deadline'
    },
    {
      title: 'Physics Lab Report',
      time: 'Friday, 5:00 PM',
      location: 'Online Submission',
      type: 'deadline'
    }
  ];

  const getEventColor = (type: string) => {
    switch (type) {
      case 'lecture': return 'bg-blue-100 border-blue-300 text-blue-800';
      case 'lab': return 'bg-green-100 border-green-300 text-green-800';
      case 'study': return 'bg-purple-100 border-purple-300 text-purple-800';
      case 'office': return 'bg-orange-100 border-orange-300 text-orange-800';
      case 'review': return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      default: return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case 'exam': return '📝';
      case 'deadline': return '⏰';
      case 'meeting': return '👥';
      default: return '📅';
    }
  };

  return (
    <div className="p-6 space-y-6">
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
                <CardTitle>Week of March 11-15, 2024</CardTitle>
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
                {/* Time column header */}
                <div className="bg-muted p-3 font-medium text-center">Time</div>
                
                {/* Day headers */}
                {days.map((day) => (
                  <div key={day} className="bg-muted p-3 font-medium text-center">
                    {day}
                  </div>
                ))}

                {/* Time slots and events */}
                {timeSlots.map((time, timeIndex) => (
                  <React.Fragment key={time}>
                    {/* Time label */}
                    <div className="bg-background p-3 text-sm text-muted-foreground border-r">
                      {time}
                    </div>
                    
                    {/* Day columns */}
                    {days.map((day) => {
                      const dayEvents = schedule[day] || [];
                      const eventAtTime = dayEvents.find(event => event.time === time);
                      
                      return (
                        <div key={`${day}-${time}`} className="bg-background p-1 min-h-[60px] relative">
                          {eventAtTime && (
                            <div className={`absolute inset-1 rounded p-2 border ${getEventColor(eventAtTime.type)}`}>
                              <div className="text-xs font-medium">{eventAtTime.code}</div>
                              <div className="text-xs truncate">{eventAtTime.title}</div>
                              <div className="text-xs flex items-center mt-1">
                                <MapPin className="h-3 w-3 mr-1" />
                                <span className="truncate">{eventAtTime.location.split(' - ')[0]}</span>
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
          {/* Today's Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Today's Schedule</span>
              </CardTitle>
              <CardDescription>Monday, March 11, 2024</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {schedule['Monday']?.map((event, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-muted/50">
                  <div className="text-sm font-medium text-muted-foreground min-w-[60px]">
                    {event.time}
                  </div>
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
              ))}
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5" />
                <span>Upcoming Deadlines</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 rounded-lg border">
                  <div className="text-lg">{getEventTypeIcon(event.type)}</div>
                  <div className="flex-1">
                    <p className="font-medium">{event.title}</p>
                    <p className="text-sm text-muted-foreground">{event.time}</p>
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
                      <MapPin className="h-3 w-3" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle>This Week</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Classes</span>
                <Badge variant="secondary">12 sessions</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Lab Sessions</span>
                <Badge variant="secondary">2 sessions</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Study Time</span>
                <Badge variant="secondary">6 hours</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Deadlines</span>
                <Badge variant="destructive">3 due</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
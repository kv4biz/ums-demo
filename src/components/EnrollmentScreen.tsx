import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Search, 
  Filter, 
  Users, 
  Clock, 
  MapPin, 
  Star,
  Plus,
  Check,
  BookOpen
} from 'lucide-react';

interface EnrollmentScreenProps {
  onOpenDialog: (dialogType: string, data?: any) => void;
}

export function EnrollmentScreen({ onOpenDialog }: EnrollmentScreenProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const availableCourses = [
    {
      id: 1,
      name: 'Advanced Algorithms',
      code: 'CS401',
      instructor: 'Dr. Anderson',
      credits: 3,
      enrolled: 28,
      capacity: 35,
      schedule: 'Mon, Wed, Fri • 10:00-11:00 AM',
      location: 'Engineering Building - Room 204',
      rating: 4.8,
      difficulty: 'Advanced',
      prerequisites: ['CS301', 'MATH250'],
      description: 'Deep dive into advanced algorithmic concepts and optimization techniques.'
    },
    {
      id: 2,
      name: 'Machine Learning Fundamentals',
      code: 'CS450',
      instructor: 'Prof. Chen',
      credits: 4,
      enrolled: 32,
      capacity: 40,
      schedule: 'Tue, Thu • 2:00-4:00 PM',
      location: 'Computer Lab - Room 105',
      rating: 4.9,
      difficulty: 'Intermediate',
      prerequisites: ['CS301', 'STAT200'],
      description: 'Introduction to machine learning algorithms and practical applications.'
    },
    {
      id: 3,
      name: 'Database Systems',
      code: 'CS350',
      instructor: 'Dr. Kumar',
      credits: 3,
      enrolled: 15,
      capacity: 30,
      schedule: 'Mon, Wed • 1:00-2:30 PM',
      location: 'Engineering Building - Room 301',
      rating: 4.6,
      difficulty: 'Intermediate',
      prerequisites: ['CS201'],
      description: 'Comprehensive study of database design, implementation, and management.'
    }
  ];

  const enrolledCourses = [
    {
      id: 4,
      name: 'Advanced Mathematics',
      code: 'MATH301',
      instructor: 'Dr. Smith',
      credits: 4,
      schedule: 'Mon, Wed, Fri • 9:00-10:00 AM',
      status: 'Enrolled'
    },
    {
      id: 5,
      name: 'Physics II',
      code: 'PHYS202',
      instructor: 'Dr. Williams',
      credits: 3,
      schedule: 'Tue, Thu • 11:00 AM-12:30 PM',
      status: 'Enrolled'
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-100 text-green-800';
      case 'Intermediate': return 'bg-yellow-100 text-yellow-800';
      case 'Advanced': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Course Enrollment</h1>
          <p className="text-muted-foreground">Browse and enroll in available courses</p>
        </div>
        <Badge variant="secondary">
          Current Credits: 15/18
        </Badge>
      </div>

      <Tabs defaultValue="available" className="w-full">
        <TabsList>
          <TabsTrigger value="available">Available Courses</TabsTrigger>
          <TabsTrigger value="enrolled">My Courses</TabsTrigger>
          <TabsTrigger value="waitlist">Waitlist</TabsTrigger>
        </TabsList>

        <TabsContent value="available" className="space-y-4">
          {/* Search and Filter */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="cs">Computer Science</SelectItem>
                <SelectItem value="math">Mathematics</SelectItem>
                <SelectItem value="physics">Physics</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>

          {/* Course Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {availableCourses.map((course) => (
              <Card key={course.id} className="hover:shadow-md transition-shadow">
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
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{course.rating}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{course.description}</p>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{course.schedule}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{course.location}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{course.enrolled}/{course.capacity} enrolled</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Badge className={getDifficultyColor(course.difficulty)}>
                        {course.difficulty}
                      </Badge>
                      {course.prerequisites.length > 0 && (
                        <Badge variant="outline">
                          Prerequisites: {course.prerequisites.join(', ')}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <Button 
                    className="w-full"
                    onClick={() => onOpenDialog('enrollment', course)}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Enroll Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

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
                    <Button variant="outline" size="sm">
                      Drop Course
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="waitlist">
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12 text-center">
              <Users className="h-12 w-12 text-muted-foreground mb-4" />
              <h3>No courses on waitlist</h3>
              <p className="text-muted-foreground mb-4">You're not currently on any course waitlists.</p>
              <Button variant="outline">Browse Available Courses</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
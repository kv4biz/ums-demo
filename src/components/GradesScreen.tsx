import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { 
  TrendingUp, 
  TrendingDown, 
  Download, 
  Eye,
  Award,
  Target,
  Calendar
} from 'lucide-react';

export function GradesScreen() {
  const [selectedSemester, setSelectedSemester] = useState('current');

  const currentGrades = [
    {
      course: 'Advanced Mathematics',
      code: 'MATH301',
      instructor: 'Dr. Smith',
      assignments: [
        { name: 'Quiz 1', grade: 'A-', points: '18/20', weight: '10%', date: '2024-01-15' },
        { name: 'Midterm Exam', grade: 'B+', points: '85/100', weight: '30%', date: '2024-02-15' },
        { name: 'Homework 1', grade: 'A', points: '95/100', weight: '15%', date: '2024-01-22' },
        { name: 'Homework 2', grade: 'A-', points: '90/100', weight: '15%', date: '2024-02-05' }
      ],
      currentGrade: 'A-',
      gpa: 3.7,
      credits: 4
    },
    {
      course: 'Computer Science Fundamentals',
      code: 'CS101',
      instructor: 'Prof. Johnson',
      assignments: [
        { name: 'Programming Assignment 1', grade: 'A', points: '100/100', weight: '20%', date: '2024-01-20' },
        { name: 'Quiz 1', grade: 'A+', points: '20/20', weight: '10%', date: '2024-01-25' },
        { name: 'Programming Assignment 2', grade: 'A', points: '95/100', weight: '20%', date: '2024-02-10' }
      ],
      currentGrade: 'A',
      gpa: 4.0,
      credits: 3
    },
    {
      course: 'Physics II',
      code: 'PHYS202',
      instructor: 'Dr. Williams',
      assignments: [
        { name: 'Lab Report 1', grade: 'B+', points: '87/100', weight: '15%', date: '2024-01-18' },
        { name: 'Quiz 1', grade: 'B', points: '16/20', weight: '10%', date: '2024-01-30' },
        { name: 'Lab Report 2', grade: 'A-', points: '92/100', weight: '15%', date: '2024-02-08' }
      ],
      currentGrade: 'B+',
      gpa: 3.3,
      credits: 3
    }
  ];

  const semesterSummary = {
    currentGPA: 3.67,
    cumulativeGPA: 3.75,
    totalCredits: 10,
    completedCredits: 45,
    trend: 'up'
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'bg-green-100 text-green-800';
    if (grade.startsWith('B')) return 'bg-blue-100 text-blue-800';
    if (grade.startsWith('C')) return 'bg-yellow-100 text-yellow-800';
    if (grade.startsWith('D')) return 'bg-orange-100 text-orange-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Grades & Transcript</h1>
          <p className="text-muted-foreground">Track your academic performance and progress</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={selectedSemester} onValueChange={setSelectedSemester}>
            <SelectTrigger className="w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="current">Spring 2024 (Current)</SelectItem>
              <SelectItem value="fall2023">Fall 2023</SelectItem>
              <SelectItem value="spring2023">Spring 2023</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export Transcript
          </Button>
        </div>
      </div>

      {/* GPA Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-medium">{semesterSummary.currentGPA}</p>
                <p className="text-sm text-muted-foreground">Current GPA</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Award className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-2xl font-medium">{semesterSummary.cumulativeGPA}</p>
                <p className="text-sm text-muted-foreground">Cumulative GPA</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              {semesterSummary.trend === 'up' ? (
                <TrendingUp className="h-5 w-5 text-green-600" />
              ) : (
                <TrendingDown className="h-5 w-5 text-red-600" />
              )}
              <div>
                <p className="text-2xl font-medium">{semesterSummary.totalCredits}</p>
                <p className="text-sm text-muted-foreground">Current Credits</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-2xl font-medium">{semesterSummary.completedCredits}</p>
                <p className="text-sm text-muted-foreground">Total Credits</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="current" className="w-full">
        <TabsList>
          <TabsTrigger value="current">Current Semester</TabsTrigger>
          <TabsTrigger value="history">Grade History</TabsTrigger>
          <TabsTrigger value="analytics">Performance Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="space-y-6">
          {currentGrades.map((course, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">{course.course}</CardTitle>
                    <CardDescription>
                      {course.code} • {course.instructor} • {course.credits} Credits
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <Badge className={getGradeColor(course.currentGrade)}>
                      Current Grade: {course.currentGrade}
                    </Badge>
                    <p className="text-sm text-muted-foreground mt-1">
                      GPA Impact: {course.gpa}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Assignment</TableHead>
                      <TableHead>Grade</TableHead>
                      <TableHead>Points</TableHead>
                      <TableHead>Weight</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {course.assignments.map((assignment, idx) => (
                      <TableRow key={idx}>
                        <TableCell className="font-medium">{assignment.name}</TableCell>
                        <TableCell>
                          <Badge className={getGradeColor(assignment.grade)} variant="secondary">
                            {assignment.grade}
                          </Badge>
                        </TableCell>
                        <TableCell>{assignment.points}</TableCell>
                        <TableCell>{assignment.weight}</TableCell>
                        <TableCell>{assignment.date}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Previous Semesters</CardTitle>
              <CardDescription>Your complete academic history</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Semester</TableHead>
                    <TableHead>Course</TableHead>
                    <TableHead>Grade</TableHead>
                    <TableHead>Credits</TableHead>
                    <TableHead>GPA</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Fall 2023</TableCell>
                    <TableCell>Calculus II (MATH201)</TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-800">A</Badge>
                    </TableCell>
                    <TableCell>4</TableCell>
                    <TableCell>4.0</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Fall 2023</TableCell>
                    <TableCell>Programming Fundamentals (CS100)</TableCell>
                    <TableCell>
                      <Badge className="bg-green-100 text-green-800">A-</Badge>
                    </TableCell>
                    <TableCell>3</TableCell>
                    <TableCell>3.7</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Fall 2023</TableCell>
                    <TableCell>Physics I (PHYS201)</TableCell>
                    <TableCell>
                      <Badge className="bg-blue-100 text-blue-800">B+</Badge>
                    </TableCell>
                    <TableCell>3</TableCell>
                    <TableCell>3.3</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>GPA Trend</CardTitle>
                <CardDescription>Your GPA progression over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Spring 2023</span>
                    <span>3.5</span>
                  </div>
                  <Progress value={87.5} className="h-2" />
                  <div className="flex items-center justify-between">
                    <span>Fall 2023</span>
                    <span>3.8</span>
                  </div>
                  <Progress value={95} className="h-2" />
                  <div className="flex items-center justify-between">
                    <span>Spring 2024</span>
                    <span>3.67</span>
                  </div>
                  <Progress value={91.75} className="h-2" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance by Subject</CardTitle>
                <CardDescription>Average grades across different subjects</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span>Mathematics</span>
                    <Badge className="bg-green-100 text-green-800">A-</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Computer Science</span>
                    <Badge className="bg-green-100 text-green-800">A</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Physics</span>
                    <Badge className="bg-blue-100 text-blue-800">B+</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>General Education</span>
                    <Badge className="bg-green-100 text-green-800">A-</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
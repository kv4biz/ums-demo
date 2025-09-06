import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { 
  Clock, 
  Upload, 
  Eye, 
  CheckCircle, 
  AlertCircle, 
  XCircle,
  FileText,
  Calendar,
  Filter,
  Download
} from 'lucide-react';

interface AssignmentsScreenProps {
  onOpenDialog: (dialogType: string, data?: any) => void;
}

export function AssignmentsScreen({ onOpenDialog }: AssignmentsScreenProps) {
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterCourse, setFilterCourse] = useState('all');

  const assignments = [
    {
      id: 1,
      title: 'Data Structures Implementation',
      course: 'Computer Science Fundamentals',
      courseCode: 'CS101',
      dueDate: '2024-03-15',
      dueTime: '11:59 PM',
      status: 'pending',
      priority: 'high',
      description: 'Implement binary tree and hash table data structures with full documentation.',
      totalPoints: 100,
      submittedAt: null,
      feedback: null,
      grade: null,
      attachments: ['project_spec.pdf', 'starter_code.zip']
    },
    {
      id: 2,
      title: 'Calculus Problem Set #3',
      course: 'Advanced Mathematics',
      courseCode: 'MATH301',
      dueDate: '2024-03-12',
      dueTime: '11:59 PM',
      status: 'overdue',
      priority: 'high',
      description: 'Complete problems 1-25 from Chapter 8, focusing on integration techniques.',
      totalPoints: 50,
      submittedAt: null,
      feedback: null,
      grade: null,
      attachments: ['problem_set_3.pdf']
    },
    {
      id: 3,
      title: 'Lab Report: Wave Interference',
      course: 'Physics II',
      courseCode: 'PHYS202',
      dueDate: '2024-03-18',
      dueTime: '5:00 PM',
      status: 'submitted',
      priority: 'medium',
      description: 'Analyze wave interference patterns from laboratory experiment.',
      totalPoints: 75,
      submittedAt: '2024-03-17 16:30:00',
      feedback: 'Good analysis, but needs more detail on error sources.',
      grade: 68,
      attachments: ['lab_data.xlsx', 'procedure.pdf']
    },
    {
      id: 4,
      title: 'Programming Assignment: Sorting Algorithms',
      course: 'Computer Science Fundamentals',
      courseCode: 'CS101',
      dueDate: '2024-03-20',
      dueTime: '11:59 PM',
      status: 'draft',
      priority: 'medium',
      description: 'Implement and compare different sorting algorithms (bubble, merge, quick sort).',
      totalPoints: 80,
      submittedAt: null,
      feedback: null,
      grade: null,
      attachments: ['sorting_spec.pdf']
    },
    {
      id: 5,
      title: 'Mathematical Proof Assignment',
      course: 'Advanced Mathematics',
      courseCode: 'MATH301',
      dueDate: '2024-03-25',
      dueTime: '11:59 PM',
      status: 'graded',
      priority: 'low',
      description: 'Prove convergence properties of infinite series.',
      totalPoints: 60,
      submittedAt: '2024-03-24 10:15:00',
      feedback: 'Excellent proof structure and clear reasoning. Well done!',
      grade: 58,
      attachments: ['proof_problems.pdf']
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'submitted': return 'bg-blue-100 text-blue-800';
      case 'graded': return 'bg-green-100 text-green-800';
      case 'overdue': return 'bg-red-100 text-red-800';
      case 'draft': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return Clock;
      case 'submitted': return Upload;
      case 'graded': return CheckCircle;
      case 'overdue': return XCircle;
      case 'draft': return FileText;
      default: return Clock;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-300';
      case 'medium': return 'border-yellow-300';
      case 'low': return 'border-green-300';
      default: return 'border-gray-300';
    }
  };

  const formatDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return `${Math.abs(diffDays)} days overdue`;
    if (diffDays === 0) return 'Due today';
    if (diffDays === 1) return 'Due tomorrow';
    return `${diffDays} days left`;
  };

  const filteredAssignments = assignments.filter(assignment => {
    if (filterStatus !== 'all' && assignment.status !== filterStatus) return false;
    if (filterCourse !== 'all' && assignment.courseCode !== filterCourse) return false;
    return true;
  });

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Assignments</h1>
          <p className="text-muted-foreground">Track and manage your course assignments</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={filterCourse} onValueChange={setFilterCourse}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="All Courses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Courses</SelectItem>
              <SelectItem value="CS101">CS101</SelectItem>
              <SelectItem value="MATH301">MATH301</SelectItem>
              <SelectItem value="PHYS202">PHYS202</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="All Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="submitted">Submitted</SelectItem>
              <SelectItem value="graded">Graded</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-yellow-600" />
              <div>
                <p className="text-2xl font-medium">2</p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Upload className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-2xl font-medium">1</p>
                <p className="text-sm text-muted-foreground">Submitted</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <XCircle className="h-5 w-5 text-red-600" />
              <div>
                <p className="text-2xl font-medium">1</p>
                <p className="text-sm text-muted-foreground">Overdue</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-2xl font-medium">85%</p>
                <p className="text-sm text-muted-foreground">Avg Grade</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">All Assignments</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="submitted">Submitted</TabsTrigger>
          <TabsTrigger value="graded">Graded</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredAssignments.map((assignment) => {
            const StatusIcon = getStatusIcon(assignment.status);
            
            return (
              <Card key={assignment.id} className={`border-l-4 ${getPriorityColor(assignment.priority)}`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{assignment.title}</CardTitle>
                      <CardDescription className="flex items-center space-x-2 mt-1">
                        <span>{assignment.course}</span>
                        <span>•</span>
                        <span>{assignment.courseCode}</span>
                        <span>•</span>
                        <span>{assignment.totalPoints} points</span>
                      </CardDescription>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge className={getStatusColor(assignment.status)}>
                        <StatusIcon className="h-3 w-3 mr-1" />
                        {assignment.status}
                      </Badge>
                      <Badge variant="outline" className="capitalize">
                        {assignment.priority} priority
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{assignment.description}</p>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span>Due: {assignment.dueDate} at {assignment.dueTime}</span>
                      </div>
                      <Badge variant="secondary">
                        {formatDaysUntilDue(assignment.dueDate)}
                      </Badge>
                    </div>
                  </div>

                  {assignment.attachments && assignment.attachments.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {assignment.attachments.map((attachment, index) => (
                        <Button key={index} variant="outline" size="sm">
                          <FileText className="h-3 w-3 mr-1" />
                          {attachment}
                        </Button>
                      ))}
                    </div>
                  )}

                  {assignment.status === 'graded' && assignment.grade !== null && (
                    <div className="p-3 bg-muted rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Grade: {assignment.grade}/{assignment.totalPoints}</span>
                        <Badge className={assignment.grade >= assignment.totalPoints * 0.9 ? 'bg-green-100 text-green-800' : assignment.grade >= assignment.totalPoints * 0.8 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}>
                          {((assignment.grade / assignment.totalPoints) * 100).toFixed(1)}%
                        </Badge>
                      </div>
                      <Progress value={(assignment.grade / assignment.totalPoints) * 100} className="mb-2" />
                      {assignment.feedback && (
                        <p className="text-sm text-muted-foreground italic">"{assignment.feedback}"</p>
                      )}
                    </div>
                  )}

                  <div className="flex justify-end space-x-2">
                    {assignment.status === 'pending' || assignment.status === 'draft' ? (
                      <Button 
                        onClick={() => onOpenDialog('submission', assignment)}
                      >
                        <Upload className="h-4 w-4 mr-2" />
                        Submit Assignment
                      </Button>
                    ) : (
                      <Button variant="outline">
                        <Eye className="h-4 w-4 mr-2" />
                        View Submission
                      </Button>
                    )}
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Download Files
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </TabsContent>

        <TabsContent value="upcoming">
          <div className="space-y-4">
            {filteredAssignments.filter(a => a.status === 'pending' || a.status === 'draft').map((assignment) => (
              <Card key={assignment.id} className={`border-l-4 ${getPriorityColor(assignment.priority)}`}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{assignment.title}</h3>
                      <p className="text-sm text-muted-foreground">{assignment.courseCode} • Due {assignment.dueDate}</p>
                    </div>
                    <Badge variant="secondary">
                      {formatDaysUntilDue(assignment.dueDate)}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="submitted">
          <div className="space-y-4">
            {filteredAssignments.filter(a => a.status === 'submitted').map((assignment) => (
              <Card key={assignment.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{assignment.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {assignment.courseCode} • Submitted {assignment.submittedAt}
                      </p>
                    </div>
                    <Badge className="bg-blue-100 text-blue-800">
                      Awaiting Grade
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="graded">
          <div className="space-y-4">
            {filteredAssignments.filter(a => a.status === 'graded').map((assignment) => (
              <Card key={assignment.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-medium">{assignment.title}</h3>
                      <p className="text-sm text-muted-foreground">{assignment.courseCode}</p>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-green-100 text-green-800">
                        {assignment.grade}/{assignment.totalPoints}
                      </Badge>
                      <p className="text-sm text-muted-foreground mt-1">
                        {((assignment.grade! / assignment.totalPoints) * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
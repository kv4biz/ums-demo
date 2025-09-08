import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import { TrendingUp, TrendingDown, Download, Award, Target, Calendar, Eye } from "lucide-react";

// Academic history (all semesters)
const academicHistory = [
  {
    semester: "Second Semester 2023/2024",
    level: "200L",
    credits: 19,
    gpa: "Awaiting",
    courses: [
      { code: "GST202", title: "Peace & Conflict Resolution", units: 2, grade: "Pending" },
      { code: "MTH202", title: "Mathematical Methods II", units: 3, grade: "Pending" },
      { code: "CSC202", title: "Computer Programming II (OOP)", units: 3, grade: "Pending" },
      { code: "CSC204", title: "Data Structures & Algorithms", units: 3, grade: "Pending" },
      { code: "CSC206", title: "Computer Organization & Architecture", units: 3, grade: "Pending" },
      { code: "CSC208", title: "Operating Systems", units: 3, grade: "Pending" },
      { code: "STA222", title: "Probability II / Statistics", units: 2, grade: "Pending" },
    ],
  },
  {
    semester: "First Semester 2023/2024",
    level: "200L",
    credits: 19,
    gpa: 3.8,
    courses: [
      { code: "GST201", title: "Use of English III", units: 2, grade: "A" },
      { code: "MTH201", title: "Mathematical Methods I", units: 3, grade: "A" },
      { code: "CSC201", title: "Computer Programming I", units: 3, grade: "A" },
      { code: "CSC203", title: "Discrete Structures", units: 3, grade: "B+" },
      { code: "CSC205", title: "Digital Logic Design", units: 3, grade: "A" },
      { code: "CSC207", title: "Introduction to File Processing", units: 2, grade: "A" },
      { code: "STA221", title: "Probability I", units: 3, grade: "B+" },
    ],
  },
  {
    semester: "Second Semester 2022/2023",
    level: "100L",
    credits: 18,
    gpa: 3.7,
    courses: [
      { code: "GST102", title: "Use of English II", units: 2, grade: "A" },
      { code: "GST108", title: "Nigerian Peoples & Culture", units: 2, grade: "A" },
      { code: "MTH102", title: "Elementary Mathematics II", units: 3, grade: "B+" },
      { code: "PHY102", title: "General Physics II", units: 3, grade: "B+" },
      { code: "CHM102", title: "General Chemistry II", units: 3, grade: "B" },
      { code: "CSC102", title: "Introduction to Problem Solving", units: 3, grade: "A" },
      { code: "CSC103", title: "Computer Hardware & Software", units: 2, grade: "A" },
    ],
  },
  {
    semester: "First Semester 2022/2023",
    level: "100L",
    credits: 19,
    gpa: 3.6,
    courses: [
      { code: "GST101", title: "Use of English I", units: 2, grade: "A" },
      { code: "GST103", title: "Philosophy & Logic", units: 2, grade: "B+" },
      { code: "MTH101", title: "Elementary Mathematics I", units: 3, grade: "B+" },
      { code: "PHY101", title: "General Physics I", units: 3, grade: "B" },
      { code: "CHM101", title: "General Chemistry I", units: 3, grade: "B" },
      { code: "CSC101", title: "Introduction to Computer Science", units: 3, grade: "A" },
      { code: "STA111", title: "Introduction to Statistics", units: 3, grade: "B+" },
    ],
  },
];

// Enrolled courses (current semester)
const enrolledCourses = [
  { code: "GST202", name: "Peace & Conflict Resolution", instructor: "Dr. Musa", credits: 2 },
  { code: "MTH202", name: "Mathematical Methods II", instructor: "Prof. Bello", credits: 3 },
  { code: "CSC202", name: "Computer Programming II (OOP)", instructor: "Dr. Okafor", credits: 3 },
  { code: "CSC204", name: "Data Structures & Algorithms", instructor: "Dr. Akinwale", credits: 3 },
  { code: "CSC206", name: "Computer Organization & Architecture", instructor: "Prof. Ibrahim", credits: 3 },
  { code: "CSC208", name: "Operating Systems", instructor: "Dr. Chukwu", credits: 3 },
  { code: "STA222", name: "Probability II / Statistics", instructor: "Dr. Hassan", credits: 2 },
];

// Build current semester grades (assignments 15%, midterm 15%, exam 70%)
const currentGrades = enrolledCourses.map((course) => ({
  course: course.name,
  code: course.code,
  instructor: course.instructor,
  credits: course.credits,
  assignments: [
    { name: "Assignment", grade: "Pending", points: "-", weight: "15%", date: "2024-03-01" },
    { name: "Midterm Test", grade: "Pending", points: "-", weight: "15%", date: "2024-04-01" },
    { name: "Exam", grade: "Awaiting", points: "-", weight: "70%", date: "2024-06-01" },
  ],
}));

const semesterSummary = {
  currentGPA: "Awaiting",
  cumulativeGPA: 3.7,
  totalCredits: 19,
  completedCredits: 56,
  trend: "up",
};

const getGradeColor = (grade: string) => {
  if (grade.startsWith("A")) return "bg-green-100 text-green-800";
  if (grade.startsWith("B")) return "bg-blue-100 text-blue-800";
  if (grade.startsWith("C")) return "bg-yellow-100 text-yellow-800";
  if (grade.startsWith("D")) return "bg-orange-100 text-orange-800";
  if (grade === "Pending" || grade === "Awaiting") return "bg-gray-100 text-gray-800";
  return "bg-red-100 text-red-800";
};

export function GradesScreen() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Grades & Transcript</h1>
          <p className="text-muted-foreground">Track your academic performance and progress</p>
        </div>
        <div className="flex items-center space-x-2">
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
                <p className="text-2xl font-medium">{semesterSummary.totalCredits}</p>
                <p className="text-sm text-muted-foreground">Current Credits</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-2">
              {semesterSummary.trend === "up" ? <TrendingUp className="h-5 w-5 text-green-600" /> : <TrendingDown className="h-5 w-5 text-red-600" />}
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
              <Calendar className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-2xl font-medium">{semesterSummary.completedCredits}</p>
                <p className="text-sm text-muted-foreground">Credits Completed</p>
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

        {/* Current Semester */}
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
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Assessment</TableHead>
                      <TableHead>Grade</TableHead>
                      <TableHead>Points</TableHead>
                      <TableHead>Weight</TableHead>
                      <TableHead>Date</TableHead>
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
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Grade History */}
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
                  {academicHistory.map((sem, i) =>
                    sem.courses.map((course, j) => (
                      <TableRow key={`${i}-${j}`}>
                        <TableCell>{sem.semester}</TableCell>
                        <TableCell>
                          {course.title} ({course.code})
                        </TableCell>
                        <TableCell>
                          <Badge className={getGradeColor(course.grade)}>{course.grade}</Badge>
                        </TableCell>
                        <TableCell>{course.units}</TableCell>
                        <TableCell>{j === 0 ? sem.gpa : ""}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics */}
        <TabsContent value="analytics">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>GPA Trend</CardTitle>
                <CardDescription>Your GPA progression over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {academicHistory
                    .filter((sem) => sem.gpa !== "Awaiting")
                    .map((sem, i) => (
                      <div key={i}>
                        <div className="flex items-center justify-between">
                          <span>{sem.semester}</span>
                          <span>{sem.gpa}</span>
                        </div>
                        <Progress value={Number(sem.gpa) * 25} className="h-2" />
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

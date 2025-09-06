import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from './ui/alert-dialog';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Bell, 
  Shield, 
  Eye, 
  Lock,
  Edit,
  Save,
  Camera
} from 'lucide-react';

export function ProfileScreen() {
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [confirmAction, setConfirmAction] = useState('');
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Adebayo',
    email: 'john.adebayo@ums.edu.ng',
    phone: '+234 803 123 4567',
    studentId: 'UMS/CS/2022/001',
    major: 'Computer Science',
    level: '200',
    gpa: '3.85',
    expectedGraduation: 'July 2026',
    address: '123 Student Hostel, University of Maiduguri, Borno State',
    emergencyContact: 'Mrs. Adebayo Fatima - +234 802 987 6543'
  });

  const [notifications, setNotifications] = useState({
    emailAssignments: true,
    emailGrades: true,
    emailAnnouncements: true
  });

  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    gradesVisible: false,
    scheduleVisible: true,
    contactVisible: false
  });

  // Academic history with Nigerian university course structure
  const academicHistory = [
    {
      semester: 'First Semester 2023/2024',
      level: '200L',
      credits: 19,
      gpa: 3.8,
      courses: [
        { code: 'GST201', title: 'Use of English III', units: 2, grade: 'A' },
        { code: 'MTH201', title: 'Mathematical Methods I', units: 3, grade: 'A' },
        { code: 'CSC201', title: 'Computer Programming I', units: 3, grade: 'A' },
        { code: 'CSC203', title: 'Discrete Structures', units: 3, grade: 'B+' },
        { code: 'CSC205', title: 'Digital Logic Design', units: 3, grade: 'A' },
        { code: 'CSC207', title: 'Introduction to File Processing', units: 2, grade: 'A' },
        { code: 'STA221', title: 'Probability I', units: 3, grade: 'B+' }
      ]
    },
    {
      semester: 'Second Semester 2023/2024',
      level: '200L',
      credits: 19,
      gpa: 'Awaiting',
      courses: [
        { code: 'GST202', title: 'Peace & Conflict Resolution', units: 2, grade: 'Pending' },
        { code: 'MTH202', title: 'Mathematical Methods II', units: 3, grade: 'Pending' },
        { code: 'CSC202', title: 'Computer Programming II (OOP)', units: 3, grade: 'Pending' },
        { code: 'CSC204', title: 'Data Structures & Algorithms', units: 3, grade: 'Pending' },
        { code: 'CSC206', title: 'Computer Organization & Architecture', units: 3, grade: 'Pending' },
        { code: 'CSC208', title: 'Operating Systems', units: 3, grade: 'Pending' },
        { code: 'STA222', title: 'Probability II / Statistics', units: 2, grade: 'Pending' }
      ]
    },
    {
      semester: 'Second Semester 2022/2023',
      level: '100L',
      credits: 18,
      gpa: 3.7,
      courses: [
        { code: 'GST102', title: 'Use of English II', units: 2, grade: 'A' },
        { code: 'GST108', title: 'Nigerian Peoples & Culture', units: 2, grade: 'A' },
        { code: 'MTH102', title: 'Elementary Mathematics II', units: 3, grade: 'B+' },
        { code: 'PHY102', title: 'General Physics II', units: 3, grade: 'B+' },
        { code: 'CHM102', title: 'General Chemistry II', units: 3, grade: 'B' },
        { code: 'CSC102', title: 'Introduction to Problem Solving', units: 3, grade: 'A' },
        { code: 'CSC103', title: 'Computer Hardware & Software', units: 2, grade: 'A' }
      ]
    },
    {
      semester: 'First Semester 2022/2023',
      level: '100L',
      credits: 19,
      gpa: 3.6,
      courses: [
        { code: 'GST101', title: 'Use of English I', units: 2, grade: 'A' },
        { code: 'GST103', title: 'Philosophy & Logic', units: 2, grade: 'B+' },
        { code: 'MTH101', title: 'Elementary Mathematics I', units: 3, grade: 'B+' },
        { code: 'PHY101', title: 'General Physics I', units: 3, grade: 'B' },
        { code: 'CHM101', title: 'General Chemistry I', units: 3, grade: 'B' },
        { code: 'CSC101', title: 'Introduction to Computer Science', units: 3, grade: 'A' },
        { code: 'STA111', title: 'Introduction to Statistics', units: 3, grade: 'B+' }
      ]
    }
  ];

  const handleSave = () => {
    setConfirmAction('edit profile');
    setShowConfirmDialog(true);
  };

  const handlePasswordChange = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match');
      return;
    }
    setConfirmAction('change password');
    setShowPasswordDialog(false);
    setShowConfirmDialog(true);
  };

  const handleRevokeSession = () => {
    setConfirmAction('revoke active session');
    setShowConfirmDialog(true);
  };

  const confirmChanges = () => {
    // Here you would implement the actual save/change logic
    console.log('Confirming:', confirmAction);
    setShowConfirmDialog(false);
    if (confirmAction === 'edit profile') {
      setIsEditing(false);
    }
    if (confirmAction === 'change password') {
      setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' });
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1>Profile & Settings</h1>
          <p className="text-muted-foreground">Manage your account information and preferences</p>
        </div>
        <Button 
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          variant={isEditing ? "default" : "outline"}
        >
          {isEditing ? (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </>
          ) : (
            <>
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </>
          )}
        </Button>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="academic">Academic Info</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Profile Picture */}
            <Card>
              <CardHeader>
                <CardTitle>Profile Picture</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center space-y-4">
                <div className="relative">
                  <Avatar className="h-32 w-32">
                    <AvatarImage src="/placeholder-avatar.jpg" />
                    <AvatarFallback className="text-2xl">
                      {profileData.firstName[0]}{profileData.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <Button size="icon" className="absolute -bottom-2 -right-2 rounded-full">
                      <Camera className="h-4 w-4" />
                    </Button>
                  )}
                </div>
                <div className="text-center">
                  <h3>{profileData.firstName} {profileData.lastName}</h3>
                  <p className="text-muted-foreground">{profileData.major}</p>
                  <Badge variant="secondary" className="mt-2">
                    {profileData.level} Level • {profileData.studentId}
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Personal Information */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={profileData.firstName}
                        onChange={(e) => setProfileData(prev => ({ ...prev, firstName: e.target.value }))}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={profileData.lastName}
                        onChange={(e) => setProfileData(prev => ({ ...prev, lastName: e.target.value }))}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="flex">
                      <Mail className="h-5 w-5 text-muted-foreground mr-2 mt-2" />
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                        disabled={!isEditing}
                        className="flex-1"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="flex">
                      <Phone className="h-5 w-5 text-muted-foreground mr-2 mt-2" />
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                        disabled={!isEditing}
                        className="flex-1"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Address</Label>
                    <div className="flex">
                      <MapPin className="h-5 w-5 text-muted-foreground mr-2 mt-2" />
                      <Input
                        id="address"
                        value={profileData.address}
                        onChange={(e) => setProfileData(prev => ({ ...prev, address: e.target.value }))}
                        disabled={!isEditing}
                        className="flex-1"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="emergency">Emergency Contact</Label>
                    <Input
                      id="emergency"
                      value={profileData.emergencyContact}
                      onChange={(e) => setProfileData(prev => ({ ...prev, emergencyContact: e.target.value }))}
                      disabled={!isEditing}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="academic" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Academic Information</CardTitle>
                  <Button variant="outline" size="sm" disabled>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Student ID</Label>
                  <Input value={profileData.studentId} disabled />
                </div>
                <div className="space-y-2">
                  <Label>Major</Label>
                  <Input value={profileData.major} disabled />
                </div>
                <div className="space-y-2">
                  <Label>Academic Level</Label>
                  <Input value={`${profileData.level} Level`} disabled />
                </div>
                <div className="space-y-2">
                  <Label>Current CGPA</Label>
                  <Input value={profileData.gpa} disabled />
                </div>
                <div className="space-y-2">
                  <Label>Expected Graduation</Label>
                  <Input value={profileData.expectedGraduation} disabled />
                  <p className="text-xs text-muted-foreground">
                    Based on 4-year Computer Science program
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Academic History</CardTitle>
                <CardDescription>Your semester-by-semester performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {academicHistory.map((semester, index) => (
                    <div key={index} className="p-4 rounded-lg bg-muted/50 space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{semester.semester}</p>
                          <p className="text-sm text-muted-foreground">
                            {semester.courses.length} courses • {semester.credits} units
                          </p>
                        </div>
                        <Badge variant={semester.gpa === 'Awaiting' ? 'secondary' : 'outline'}>
                          {semester.gpa === 'Awaiting' ? 'Awaiting GPA' : `GPA: ${semester.gpa}`}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        {semester.courses.map((course, courseIndex) => (
                          <div key={courseIndex} className="flex items-center justify-between text-sm">
                            <div className="flex-1">
                              <span className="font-medium">{course.code}</span>
                              <span className="text-muted-foreground ml-2">{course.title}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="text-muted-foreground">{course.units} units</span>
                              <Badge 
                                variant={course.grade === 'Pending' ? 'secondary' : 'outline'}
                                className="text-xs"
                              >
                                {course.grade}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <span>Notification Preferences</span>
              </CardTitle>
              <CardDescription>Choose how you want to receive notifications via email</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-medium mb-4">Email Notifications</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="emailAssignments">Assignment reminders</Label>
                      <p className="text-sm text-muted-foreground">Get notified about upcoming assignment deadlines</p>
                    </div>
                    <Switch
                      id="emailAssignments"
                      checked={notifications.emailAssignments}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, emailAssignments: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="emailGrades">Grade updates</Label>
                      <p className="text-sm text-muted-foreground">Receive notifications when new grades are posted</p>
                    </div>
                    <Switch
                      id="emailGrades"
                      checked={notifications.emailGrades}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, emailGrades: checked }))}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="emailAnnouncements">Course announcements</Label>
                      <p className="text-sm text-muted-foreground">Stay updated with important course announcements</p>
                    </div>
                    <Switch
                      id="emailAnnouncements"
                      checked={notifications.emailAnnouncements}
                      onCheckedChange={(checked) => setNotifications(prev => ({ ...prev, emailAnnouncements: checked }))}
                    />
                  </div>
                </div>
              </div>

              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  <strong>Note:</strong> All notifications will be sent to your university email address: {profileData.email}
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="h-5 w-5" />
                <span>Privacy Settings</span>
              </CardTitle>
              <CardDescription>Control who can see your information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="profileVisible">Profile visibility</Label>
                  <p className="text-sm text-muted-foreground">Allow other students to view your profile</p>
                </div>
                <Switch
                  id="profileVisible"
                  checked={privacy.profileVisible}
                  onCheckedChange={(checked) => setPrivacy(prev => ({ ...prev, profileVisible: checked }))}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="gradesVisible">Grade sharing</Label>
                  <p className="text-sm text-muted-foreground">Share your grades with study groups</p>
                </div>
                <Switch
                  id="gradesVisible"
                  checked={privacy.gradesVisible}
                  onCheckedChange={(checked) => setPrivacy(prev => ({ ...prev, gradesVisible: checked }))}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="scheduleVisible">Schedule visibility</Label>
                  <p className="text-sm text-muted-foreground">Let others see your class schedule</p>
                </div>
                <Switch
                  id="scheduleVisible"
                  checked={privacy.scheduleVisible}
                  onCheckedChange={(checked) => setPrivacy(prev => ({ ...prev, scheduleVisible: checked }))}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="contactVisible">Contact information</Label>
                  <p className="text-sm text-muted-foreground">Allow classmates to see your contact details</p>
                </div>
                <Switch
                  id="contactVisible"
                  checked={privacy.contactVisible}
                  onCheckedChange={(checked) => setPrivacy(prev => ({ ...prev, contactVisible: checked }))}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Security Settings</span>
              </CardTitle>
              <CardDescription>Manage your account security</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-medium mb-4">Password</h4>
                <div className="space-y-3">
                  <Dialog open={showPasswordDialog} onOpenChange={setShowPasswordDialog}>
                    <DialogTrigger asChild>
                      <Button variant="outline">
                        <Lock className="h-4 w-4 mr-2" />
                        Change Password
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                      <DialogHeader>
                        <DialogTitle>Change Password</DialogTitle>
                        <DialogDescription>
                          Enter your current password and choose a new one.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="oldPassword">Current Password</Label>
                          <Input
                            id="oldPassword"
                            type="password"
                            value={passwordData.oldPassword}
                            onChange={(e) => setPasswordData(prev => ({ ...prev, oldPassword: e.target.value }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="newPassword">New Password</Label>
                          <Input
                            id="newPassword"
                            type="password"
                            value={passwordData.newPassword}
                            onChange={(e) => setPasswordData(prev => ({ ...prev, newPassword: e.target.value }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="confirmPassword">Confirm New Password</Label>
                          <Input
                            id="confirmPassword"
                            type="password"
                            value={passwordData.confirmPassword}
                            onChange={(e) => setPasswordData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setShowPasswordDialog(false)}>
                          Cancel
                        </Button>
                        <Button onClick={handlePasswordChange}>Change Password</Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                  <p className="text-sm text-muted-foreground">
                    Last changed: 2 months ago
                  </p>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium mb-4">Two-Factor Authentication</h4>
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Add an extra layer of security to your account
                  </p>
                  <Button variant="outline">
                    <Shield className="h-4 w-4 mr-2" />
                    Enable 2FA
                  </Button>
                </div>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium mb-4">Active Sessions</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <p className="font-medium">Current session</p>
                      <p className="text-sm text-muted-foreground">Chrome on Windows • Active now</p>
                    </div>
                    <Badge variant="secondary">Current</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div>
                      <p className="font-medium">Mobile app</p>
                      <p className="text-sm text-muted-foreground">Android • Last active 4 hours ago</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleRevokeSession}>
                      Revoke
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Confirmation Dialog */}
      <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Changes</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to {confirmAction}? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmChanges} disabled>
              Confirm Changes
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
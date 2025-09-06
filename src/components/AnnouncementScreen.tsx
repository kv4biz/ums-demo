import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  Bell, 
  Calendar, 
  Clock,
  Search,
  Filter,
  Pin,
  Eye,
  Download,
  BookOpen,
  GraduationCap,
  AlertCircle,
  Info,
  CheckCircle,
  Megaphone
} from 'lucide-react';

export function AnnouncementScreen() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock announcement data for Nigerian university
  const announcements = [
    {
      id: 1,
      title: 'Second Semester 2024/2025 Academic Calendar Released',
      category: 'academic',
      priority: 'high',
      date: '2025-01-15',
      time: '10:30 AM',
      department: 'Academic Affairs',
      content: 'The Academic Planning Unit hereby announces the release of the Second Semester 2024/2025 academic calendar. Classes will commence on Monday, February 3rd, 2025. Registration closes on February 14th, 2025. Mid-semester break: March 17-21, 2025. Semester examination begins May 12th, 2025.',
      pinned: true,
      read: false
    },
    {
      id: 2,
      title: 'Payment of School Fees - Second Semester 2024/2025',
      category: 'finance',
      priority: 'high',
      date: '2025-01-12',
      time: '2:15 PM',
      department: 'Bursary Department',
      content: 'All students are hereby informed that the payment of Second Semester school fees is now due. The deadline for payment is February 28th, 2025. Late payment attracts a penalty of ₦5,000. Students can pay online via Paystack or visit the bank branches for direct payment.',
      pinned: true,
      read: true
    },
    {
      id: 3,
      title: 'Course Registration for 200 Level Students - Computer Science Department',
      category: 'academic',
      priority: 'medium',
      date: '2025-01-10',
      time: '9:00 AM',
      department: 'Computer Science Department',
      content: 'All 200 Level Computer Science students are required to complete their course registration between January 20th - February 10th, 2025. Course forms are available at the departmental office. Required documents: Previous semester result, payment receipt, and passport photograph.',
      pinned: false,
      read: false
    },
    {
      id: 4,
      title: 'SUG Elections 2025 - Call for Nominations',
      category: 'events',
      priority: 'medium',
      date: '2025-01-08',
      time: '4:00 PM',
      department: 'Student Union Government',
      content: 'The Student Union Government hereby calls for nominations for the 2025 SUG Elections. Positions available: President, Vice President, Secretary General, Financial Secretary, PRO, Social Director. Nomination forms available at SUG Secretariat. Deadline: January 25th, 2025.',
      pinned: false,
      read: true
    },
    {
      id: 5,
      title: 'Library Renovation and New E-Resources',
      category: 'facilities',
      priority: 'low',
      date: '2025-01-05',
      time: '11:45 AM',
      department: 'University Library',
      content: 'The University Library will undergo partial renovation from February 1st - March 15th, 2025. The Digital Library section will remain operational. New e-resources including IEEE Xplore, ACM Digital Library, and SpringerLink have been added to support Computer Science students.',
      pinned: false,
      read: true
    },
    {
      id: 6,
      title: 'Inter-Faculty Programming Competition 2025',
      category: 'events',
      priority: 'medium',
      date: '2025-01-03',
      time: '1:20 PM',
      department: 'Faculty of Sciences',
      content: 'The Faculty of Sciences presents the Inter-Faculty Programming Competition 2025. Open to all students in Computer Science, Mathematics, and related fields. Registration: January 15th - February 5th, 2025. Competition date: February 20th, 2025. Prizes worth ₦500,000 to be won!',
      pinned: false,
      read: false
    },
    {
      id: 7,
      title: 'Medical Centre Services and Health Insurance',
      category: 'health',
      priority: 'low',
      date: '2024-12-20',
      time: '3:30 PM',
      department: 'University Medical Centre',
      content: 'All students are reminded that medical services are available at the University Medical Centre from 8:00 AM - 6:00 PM daily. Health insurance enrollment is ongoing. Annual premium: ₦15,000. Services covered include consultation, basic medications, and emergency treatment.',
      pinned: false,
      read: true
    },
    {
      id: 8,
      title: 'Industrial Attachment Placement - Final Year Students',
      category: 'academic',
      priority: 'high',
      date: '2024-12-18',
      time: '10:15 AM',
      department: 'Career Services Centre',
      content: 'Final year Computer Science students (400 Level) are required to complete their Industrial Attachment (IT) before graduation. The Career Services Centre has secured placements with MTN, Airtel, Interswitch, and other tech companies. Application deadline: January 31st, 2025.',
      pinned: false,
      read: true
    }
  ];

  const categories = [
    { id: 'all', label: 'All Announcements', icon: Bell },
    { id: 'academic', label: 'Academic Affairs', icon: GraduationCap },
    { id: 'finance', label: 'Finance & Payment', icon: BookOpen },
    { id: 'events', label: 'Events & Activities', icon: Calendar },
    { id: 'facilities', label: 'Facilities & Services', icon: Info },
    { id: 'health', label: 'Health & Medical', icon: CheckCircle },
  ];

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">High Priority</Badge>;
      case 'medium':
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Medium Priority</Badge>;
      case 'low':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Low Priority</Badge>;
      default:
        return <Badge variant="secondary">Normal</Badge>;
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="h-4 w-4 text-red-600" />;
      case 'medium':
        return <Info className="h-4 w-4 text-yellow-600" />;
      case 'low':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      default:
        return <Bell className="h-4 w-4 text-blue-600" />;
    }
  };

  const getCategoryIcon = (category: string) => {
    const categoryData = categories.find(cat => cat.id === category);
    if (!categoryData) return <Bell className="h-4 w-4" />;
    const Icon = categoryData.icon;
    return <Icon className="h-4 w-4" />;
  };

  const filteredAnnouncements = announcements.filter(announcement => {
    const matchesCategory = selectedCategory === 'all' || announcement.category === selectedCategory;
    const matchesSearch = searchQuery === '' || 
      announcement.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      announcement.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      announcement.department.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const pinnedAnnouncements = filteredAnnouncements.filter(a => a.pinned);
  const regularAnnouncements = filteredAnnouncements.filter(a => !a.pinned);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Announcements</h1>
          <p className="text-muted-foreground">Stay updated with university news and important information</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Export All
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Bell className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-muted-foreground">Total Announcements</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-semibold">{announcements.length}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Eye className="h-4 w-4 text-green-600" />
              <span className="text-sm text-muted-foreground">Unread</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-semibold text-red-600">
                {announcements.filter(a => !a.read).length}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Pin className="h-4 w-4 text-purple-600" />
              <span className="text-sm text-muted-foreground">Pinned</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-semibold text-purple-600">
                {announcements.filter(a => a.pinned).length}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <span className="text-sm text-muted-foreground">High Priority</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-semibold text-red-600">
                {announcements.filter(a => a.priority === 'high').length}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search announcements..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-48">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <SelectItem key={category.id} value={category.id}>
                  <div className="flex items-center space-x-2">
                    <Icon className="h-4 w-4" />
                    <span>{category.label}</span>
                  </div>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </div>

      {/* Announcements Content */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Announcements</TabsTrigger>
          <TabsTrigger value="pinned">Pinned Only</TabsTrigger>
          <TabsTrigger value="unread">Unread Only</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {/* Pinned Announcements */}
          {pinnedAnnouncements.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Pin className="h-4 w-4 text-purple-600" />
                <h3 className="text-lg font-medium">Pinned Announcements</h3>
              </div>
              {pinnedAnnouncements.map((announcement) => (
                <Card key={announcement.id} className="border-l-4 border-l-purple-500">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          {getPriorityIcon(announcement.priority)}
                          <CardTitle className={`text-base ${!announcement.read ? 'font-bold' : ''}`}>
                            {announcement.title}
                          </CardTitle>
                          {!announcement.read && <div className="w-2 h-2 bg-blue-600 rounded-full" />}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            {getCategoryIcon(announcement.category)}
                            <span>{announcement.department}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-3 w-3" />
                            <span>{announcement.date}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{announcement.time}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {getPriorityBadge(announcement.priority)}
                        <Pin className="h-4 w-4 text-purple-600" />
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm">{announcement.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Regular Announcements */}
          <div className="space-y-4">
            {pinnedAnnouncements.length > 0 && (
              <div className="flex items-center space-x-2">
                <Megaphone className="h-4 w-4 text-blue-600" />
                <h3 className="text-lg font-medium">Recent Announcements</h3>
              </div>
            )}
            {regularAnnouncements.map((announcement) => (
              <Card key={announcement.id} className={`${!announcement.read ? 'bg-blue-50 border-blue-200' : ''}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {getPriorityIcon(announcement.priority)}
                        <CardTitle className={`text-base ${!announcement.read ? 'font-bold' : ''}`}>
                          {announcement.title}
                        </CardTitle>
                        {!announcement.read && <div className="w-2 h-2 bg-blue-600 rounded-full" />}
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          {getCategoryIcon(announcement.category)}
                          <span>{announcement.department}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>{announcement.date}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-3 w-3" />
                          <span>{announcement.time}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getPriorityBadge(announcement.priority)}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm">{announcement.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="pinned" className="space-y-4">
          {pinnedAnnouncements.length > 0 ? (
            pinnedAnnouncements.map((announcement) => (
              <Card key={announcement.id} className="border-l-4 border-l-purple-500">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {getPriorityIcon(announcement.priority)}
                        <CardTitle className="text-base">{announcement.title}</CardTitle>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>{announcement.department}</span>
                        <span>{announcement.date}</span>
                        <span>{announcement.time}</span>
                      </div>
                    </div>
                    {getPriorityBadge(announcement.priority)}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm">{announcement.content}</p>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Pin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">No Pinned Announcements</h3>
                <p className="text-muted-foreground">There are currently no pinned announcements.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="unread" className="space-y-4">
          {announcements.filter(a => !a.read).length > 0 ? (
            announcements.filter(a => !a.read).map((announcement) => (
              <Card key={announcement.id} className="bg-blue-50 border-blue-200">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {getPriorityIcon(announcement.priority)}
                        <CardTitle className="text-base font-bold">{announcement.title}</CardTitle>
                        <div className="w-2 h-2 bg-blue-600 rounded-full" />
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <span>{announcement.department}</span>
                        <span>{announcement.date}</span>
                        <span>{announcement.time}</span>
                      </div>
                    </div>
                    {getPriorityBadge(announcement.priority)}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm">{announcement.content}</p>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">All Caught Up!</h3>
                <p className="text-muted-foreground">You have read all announcements.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
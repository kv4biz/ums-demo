import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { 
  BookOpen, 
  Search, 
  Filter,
  Download,
  Eye,
  Star,
  Clock,
  Calendar,
  User,
  Tag,
  Volume2,
  FileText,
  Video,
  Headphones,
  BookMarked,
  Library,
  Plus,
  Heart,
  Share,
  ExternalLink
} from 'lucide-react';

export function LibraryScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedResource, setSelectedResource] = useState<any>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);

  // Mock library data for Nigerian Computer Science students
  const libraryStats = {
    totalBooks: 12450,
    digitalResources: 3280,
    audioBooks: 156,
    videosLectures: 89,
    borrowed: 3,
    reserved: 1
  };

  const categories = [
    { id: 'all', label: 'All Resources', icon: Library },
    { id: 'books', label: 'Books', icon: BookOpen },
    { id: 'ebooks', label: 'E-Books', icon: FileText },
    { id: 'audio', label: 'Audio Books', icon: Headphones },
    { id: 'videos', label: 'Video Lectures', icon: Video },
    { id: 'journals', label: 'Journals', icon: BookMarked },
    { id: 'research', label: 'Research Papers', icon: FileText }
  ];

  const resources = [
    {
      id: 1,
      title: 'Introduction to Algorithms (CLRS)',
      type: 'book',
      authors: ['Thomas H. Cormen', 'Charles E. Leiserson', 'Ronald L. Rivest'],
      category: 'Computer Science',
      subject: 'Data Structures & Algorithms',
      publisher: 'MIT Press',
      year: 2022,
      isbn: '978-0262046305',
      pages: 1312,
      language: 'English',
      format: 'Hardcover',
      location: 'CS Section - Row 5, Shelf B',
      callNumber: 'QA76.6.C67',
      status: 'available',
      rating: 4.8,
      description: 'The definitive guide to algorithms, covering fundamental concepts, analysis techniques, and practical implementations.',
      borrowedCount: 245,
      reservations: 0
    },
    {
      id: 2,
      title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
      type: 'ebook',
      authors: ['Robert C. Martin'],
      category: 'Computer Science',
      subject: 'Software Engineering',
      publisher: 'Prentice Hall',
      year: 2008,
      isbn: '978-0132350884',
      pages: 464,
      language: 'English',
      format: 'PDF',
      fileSize: '15.2 MB',
      downloadCount: 1023,
      status: 'available',
      rating: 4.7,
      description: 'Learn how to write clean, maintainable code that does what you intend it to do.',
      url: '/downloads/clean-code.pdf'
    },
    {
      id: 3,
      title: 'Machine Learning Fundamentals',
      type: 'audio',
      authors: ['Dr. Sarah Williams'],
      category: 'Computer Science',
      subject: 'Artificial Intelligence',
      publisher: 'TechAudio',
      year: 2023,
      duration: '12 hours 45 minutes',
      language: 'English',
      format: 'MP3',
      fileSize: '850 MB',
      status: 'available',
      rating: 4.6,
      description: 'Comprehensive audio course covering machine learning basics, algorithms, and practical applications.',
      chapters: 24
    },
    {
      id: 4,
      title: 'Database Systems: Complete Course',
      type: 'video',
      authors: ['Prof. Michael Chen'],
      category: 'Computer Science',
      subject: 'Database Systems',
      publisher: 'EduVideo',
      year: 2024,
      duration: '8 hours 30 minutes',
      language: 'English',
      format: 'MP4',
      resolution: '1080p',
      status: 'available',
      rating: 4.9,
      description: 'Complete video lecture series covering database design, SQL, normalization, and advanced topics.',
      lectures: 32
    },
    {
      id: 5,
      title: 'Data Structures and Algorithms in Java',
      type: 'book',
      authors: ['Robert Lafore'],
      category: 'Computer Science',
      subject: 'Programming',
      publisher: 'Sams Publishing',
      year: 2017,
      isbn: '978-0672324536',
      pages: 800,
      language: 'English',
      format: 'Paperback',
      location: 'CS Section - Row 3, Shelf A',
      callNumber: 'QA76.73.J38',
      status: 'borrowed',
      dueDate: '2025-02-20',
      rating: 4.5,
      description: 'Practical approach to data structures and algorithms using Java programming language.',
      borrowedCount: 189
    },
    {
      id: 6,
      title: 'Python Programming: From Beginner to Expert',
      type: 'ebook',
      authors: ['John Matthews', 'Lisa Rodriguez'],
      category: 'Computer Science',
      subject: 'Programming',
      publisher: 'CodePress',
      year: 2023,
      isbn: '978-0987654321',
      pages: 650,
      language: 'English',
      format: 'EPUB',
      fileSize: '8.7 MB',
      status: 'available',
      rating: 4.4,
      description: 'Complete guide to Python programming with practical examples and projects.',
      downloadCount: 756
    },
    {
      id: 7,
      title: 'Computer Networks: Principles and Practice',
      type: 'book',
      authors: ['Andrew Tanenbaum', 'David Wetherall'],
      category: 'Computer Science',
      subject: 'Computer Networks',
      publisher: 'Pearson',
      year: 2021,
      isbn: '978-0132126953',
      pages: 960,
      language: 'English',
      format: 'Hardcover',
      location: 'CS Section - Row 7, Shelf C',
      callNumber: 'TK5105.5.T36',
      status: 'reserved',
      reservedBy: 'You',
      availableDate: '2025-02-15',
      rating: 4.6,
      description: 'Comprehensive coverage of computer networks from protocols to applications.',
      borrowedCount: 156
    },
    {
      id: 8,
      title: 'Introduction to Operating Systems',
      type: 'video',
      authors: ['Dr. Emily Johnson'],
      category: 'Computer Science',
      subject: 'Operating Systems',
      publisher: 'UniversityTV',
      year: 2023,
      duration: '15 hours 20 minutes',
      language: 'English',
      format: 'MP4',
      resolution: '720p',
      status: 'available',
      rating: 4.3,
      description: 'Complete video course on operating system concepts, processes, memory management, and file systems.',
      lectures: 48
    },
    {
      id: 9,
      title: 'ACM Computing Surveys - Vol 57, Issue 2',
      type: 'journal',
      authors: ['Various Authors'],
      category: 'Computer Science',
      subject: 'Research',
      publisher: 'ACM',
      year: 2024,
      issn: '0360-0300',
      pages: 120,
      language: 'English',
      format: 'Digital',
      status: 'available',
      rating: 4.7,
      description: 'Latest research papers in computer science including AI, machine learning, and software engineering.',
      articles: 8
    },
    {
      id: 10,
      title: 'Cybersecurity Fundamentals',
      type: 'audio',
      authors: ['Dr. Mark Thompson'],
      category: 'Computer Science',
      subject: 'Cybersecurity',
      publisher: 'SecureAudio',
      year: 2024,
      duration: '9 hours 15 minutes',
      language: 'English',
      format: 'MP3',
      fileSize: '650 MB',
      status: 'available',
      rating: 4.5,
      description: 'Audio course covering cybersecurity basics, threats, defenses, and best practices.',
      chapters: 18
    }
  ];

  const borrowedBooks = [
    {
      id: 5,
      title: 'Data Structures and Algorithms in Java',
      author: 'Robert Lafore',
      borrowDate: '2025-01-20',
      dueDate: '2025-02-20',
      status: 'borrowed',
      renewals: 1
    },
    {
      id: 11,
      title: 'Software Engineering: A Practitioner\'s Approach',
      author: 'Roger Pressman',
      borrowDate: '2025-01-15',
      dueDate: '2025-02-15',
      status: 'overdue',
      renewals: 0
    },
    {
      id: 12,
      title: 'Computer Graphics: Principles and Practice',
      author: 'John Hughes',
      borrowDate: '2025-01-25',
      dueDate: '2025-02-25',
      status: 'borrowed',
      renewals: 0
    }
  ];

  const getStatusBadge = (status: string, dueDate?: string) => {
    switch (status) {
      case 'available':
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Available</Badge>;
      case 'borrowed':
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Borrowed</Badge>;
      case 'reserved':
        return <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">Reserved</Badge>;
      case 'overdue':
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100">Overdue</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'book':
        return <BookOpen className="h-4 w-4" />;
      case 'ebook':
        return <FileText className="h-4 w-4" />;
      case 'audio':
        return <Headphones className="h-4 w-4" />;
      case 'video':
        return <Video className="h-4 w-4" />;
      case 'journal':
        return <BookMarked className="h-4 w-4" />;
      default:
        return <BookOpen className="h-4 w-4" />;
    }
  };

  const filteredResources = resources.filter(resource => {
    const matchesCategory = selectedCategory === 'all' || 
      (selectedCategory === 'books' && resource.type === 'book') ||
      (selectedCategory === 'ebooks' && resource.type === 'ebook') ||
      (selectedCategory === 'audio' && resource.type === 'audio') ||
      (selectedCategory === 'videos' && resource.type === 'video') ||
      (selectedCategory === 'journals' && resource.type === 'journal');
    
    const matchesSearch = searchQuery === '' || 
      resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.authors.some(author => author.toLowerCase().includes(searchQuery.toLowerCase())) ||
      resource.subject.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  const handleResourceClick = (resource: any) => {
    setSelectedResource(resource);
    setIsDetailDialogOpen(true);
  };

  const handleAction = (resource: any, action: string) => {
    console.log(`${action} resource:`, resource);
    // In real app, this would make API calls
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1>Digital Library</h1>
          <p className="text-muted-foreground">Access books, e-resources, and study materials</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Heart className="h-4 w-4 mr-2" />
            My Favorites
          </Button>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Reading List
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-muted-foreground">Total Books</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-semibold">{libraryStats.totalBooks.toLocaleString()}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4 text-green-600" />
              <span className="text-sm text-muted-foreground">Digital Resources</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-semibold">{libraryStats.digitalResources.toLocaleString()}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Headphones className="h-4 w-4 text-purple-600" />
              <span className="text-sm text-muted-foreground">Audio Books</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-semibold">{libraryStats.audioBooks}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Video className="h-4 w-4 text-red-600" />
              <span className="text-sm text-muted-foreground">Video Lectures</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-semibold">{libraryStats.videosLectures}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-orange-600" />
              <span className="text-sm text-muted-foreground">Borrowed</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-semibold text-orange-600">{libraryStats.borrowed}</div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <BookMarked className="h-4 w-4 text-indigo-600" />
              <span className="text-sm text-muted-foreground">Reserved</span>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-semibold text-indigo-600">{libraryStats.reserved}</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search books, authors, subjects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-48">
            <Filter className="h-4 w-4 mr-2" />
            <SelectValue placeholder="Filter by type" />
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

      {/* Main Content */}
      <Tabs defaultValue="catalog" className="space-y-4">
        <TabsList>
          <TabsTrigger value="catalog">Library Catalog</TabsTrigger>
          <TabsTrigger value="borrowed">My Borrowed Books</TabsTrigger>
          <TabsTrigger value="favorites">Favorites</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
        </TabsList>

        <TabsContent value="catalog" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredResources.map((resource) => (
              <Card key={resource.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {getTypeIcon(resource.type)}
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 text-yellow-500 fill-current" />
                          <span className="text-sm">{resource.rating}</span>
                        </div>
                      </div>
                      <CardTitle className="text-sm line-clamp-2" onClick={() => handleResourceClick(resource)}>
                        {resource.title}
                      </CardTitle>
                      <p className="text-xs text-muted-foreground mt-1">
                        {resource.authors.join(', ')}
                      </p>
                    </div>
                    {getStatusBadge(resource.status)}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Tag className="h-3 w-3" />
                        <span>{resource.subject}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-3 w-3" />
                        <span>{resource.year}</span>
                      </div>
                    </div>
                    
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {resource.description}
                    </p>

                    <div className="flex space-x-2 pt-2">
                      {resource.status === 'available' && (
                        <>
                          {resource.type === 'book' && (
                            <Button size="sm" onClick={() => handleAction(resource, 'borrow')}>
                              Borrow
                            </Button>
                          )}
                          {(resource.type === 'ebook' || resource.type === 'audio' || resource.type === 'video') && (
                            <Button size="sm" onClick={() => handleAction(resource, 'access')}>
                              <Eye className="h-3 w-3 mr-1" />
                              Access
                            </Button>
                          )}
                        </>
                      )}
                      
                      {resource.status === 'borrowed' && resource.type === 'book' && (
                        <Button size="sm" variant="outline" onClick={() => handleAction(resource, 'reserve')}>
                          Reserve
                        </Button>
                      )}

                      <Button size="sm" variant="ghost" onClick={() => handleAction(resource, 'favorite')}>
                        <Heart className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="borrowed" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>My Borrowed Books</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Borrow Date</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {borrowedBooks.map((book) => (
                    <TableRow key={book.id}>
                      <TableCell className="font-medium">{book.title}</TableCell>
                      <TableCell>{book.author}</TableCell>
                      <TableCell>{book.borrowDate}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3 text-muted-foreground" />
                          <span>{book.dueDate}</span>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(book.status, book.dueDate)}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            Renew
                          </Button>
                          <Button size="sm" variant="outline">
                            Return
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="favorites" className="space-y-4">
          <Card>
            <CardContent className="p-8 text-center">
              <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No Favorite Resources</h3>
              <p className="text-muted-foreground">Add resources to your favorites to see them here.</p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resources.slice(0, 6).map((resource) => (
              <Card key={resource.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        {getTypeIcon(resource.type)}
                        <Badge variant="secondary" className="text-xs">Recommended</Badge>
                      </div>
                      <CardTitle className="text-sm line-clamp-2">
                        {resource.title}
                      </CardTitle>
                      <p className="text-xs text-muted-foreground mt-1">
                        {resource.authors.join(', ')}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {resource.description}
                  </p>
                  <Button size="sm" className="mt-2 w-full">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Resource Detail Dialog */}
      <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              {selectedResource && getTypeIcon(selectedResource.type)}
              <span>{selectedResource?.title}</span>
            </DialogTitle>
          </DialogHeader>
          
          {selectedResource && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Authors</Label>
                  <p className="text-sm">{selectedResource.authors.join(', ')}</p>
                </div>
                <div>
                  <Label>Subject</Label>
                  <p className="text-sm">{selectedResource.subject}</p>
                </div>
                <div>
                  <Label>Publisher</Label>
                  <p className="text-sm">{selectedResource.publisher}</p>
                </div>
                <div>
                  <Label>Year</Label>
                  <p className="text-sm">{selectedResource.year}</p>
                </div>
                {selectedResource.isbn && (
                  <div>
                    <Label>ISBN</Label>
                    <p className="text-sm">{selectedResource.isbn}</p>
                  </div>
                )}
                {selectedResource.pages && (
                  <div>
                    <Label>Pages</Label>
                    <p className="text-sm">{selectedResource.pages}</p>
                  </div>
                )}
              </div>

              <div>
                <Label>Description</Label>
                <p className="text-sm mt-1">{selectedResource.description}</p>
              </div>

              {selectedResource.location && (
                <div>
                  <Label>Location</Label>
                  <p className="text-sm">{selectedResource.location}</p>
                </div>
              )}

              <div className="flex space-x-2">
                {selectedResource.status === 'available' && (
                  <>
                    {selectedResource.type === 'book' && (
                      <Button onClick={() => handleAction(selectedResource, 'borrow')}>
                        Borrow Book
                      </Button>
                    )}
                    {(selectedResource.type === 'ebook' || selectedResource.type === 'audio' || selectedResource.type === 'video') && (
                      <Button onClick={() => handleAction(selectedResource, 'access')}>
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Access Resource
                      </Button>
                    )}
                  </>
                )}
                
                <Button variant="outline" onClick={() => handleAction(selectedResource, 'favorite')}>
                  <Heart className="h-4 w-4 mr-2" />
                  Add to Favorites
                </Button>
                
                <Button variant="outline" onClick={() => handleAction(selectedResource, 'share')}>
                  <Share className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
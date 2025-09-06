import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { Alert, AlertDescription } from '../ui/alert';
import { 
  Clock, 
  MapPin, 
  Users, 
  Star, 
  BookOpen, 
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

interface Course {
  id: number;
  name: string;
  code: string;
  instructor: string;
  credits: number;
  enrolled: number;
  capacity: number;
  schedule: string;
  location: string;
  rating: number;
  difficulty: string;
  prerequisites: string[];
  description: string;
}

interface EnrollmentDialogProps {
  isOpen: boolean;
  onClose: () => void;
  course: Course | null;
}

export function EnrollmentDialog({ isOpen, onClose, course }: EnrollmentDialogProps) {
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [enrollmentSuccess, setEnrollmentSuccess] = useState(false);

  if (!course) return null;

  const handleEnroll = async () => {
    setIsEnrolling(true);
    // Simulate enrollment process
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsEnrolling(false);
    setEnrollmentSuccess(true);
    
    // Close dialog after showing success message
    setTimeout(() => {
      setEnrollmentSuccess(false);
      onClose();
    }, 2000);
  };

  const spotsRemaining = course.capacity - course.enrolled;
  const isAlmostFull = spotsRemaining <= 5;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {enrollmentSuccess ? 'Enrollment Successful!' : 'Confirm Course Enrollment'}
          </DialogTitle>
          <DialogDescription>
            {enrollmentSuccess 
              ? 'You have successfully enrolled in this course.'
              : 'Please review the course details before confirming your enrollment.'
            }
          </DialogDescription>
        </DialogHeader>

        {enrollmentSuccess ? (
          <div className="flex flex-col items-center justify-center py-8 space-y-4">
            <CheckCircle className="h-16 w-16 text-green-600" />
            <div className="text-center">
              <h3 className="text-lg font-medium">Welcome to {course.name}!</h3>
              <p className="text-muted-foreground">
                You can now access course materials and assignments.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Course Information */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium">{course.name}</h3>
                <p className="text-muted-foreground">{course.code} • {course.instructor}</p>
              </div>
              
              <p className="text-sm">{course.description}</p>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm">
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                    <span>{course.credits} Credit Hours</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span>{course.schedule}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span>{course.location}</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-sm">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span>{course.enrolled}/{course.capacity} Enrolled</span>
                    {isAlmostFull && (
                      <Badge variant="destructive" className="text-xs">
                        {spotsRemaining} spots left
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>{course.rating} Rating</span>
                  </div>
                  <Badge variant="outline" className="w-fit">
                    {course.difficulty} Level
                  </Badge>
                </div>
              </div>
            </div>

            <Separator />

            {/* Prerequisites Warning */}
            {course.prerequisites.length > 0 && (
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Prerequisites required:</strong> {course.prerequisites.join(', ')}
                  <br />
                  <span className="text-xs text-muted-foreground">
                    Please ensure you have completed these courses before enrolling.
                  </span>
                </AlertDescription>
              </Alert>
            )}

            {/* Enrollment Impact */}
            <div className="bg-muted/50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Enrollment Impact</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between">
                  <span>Current Credits:</span>
                  <span>15</span>
                </div>
                <div className="flex justify-between">
                  <span>After Enrollment:</span>
                  <span>{15 + course.credits}</span>
                </div>
                <div className="flex justify-between">
                  <span>Credit Limit:</span>
                  <span>18</span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between font-medium text-foreground">
                  <span>Remaining Credits Available:</span>
                  <span>{18 - (15 + course.credits)}</span>
                </div>
              </div>
            </div>

            {/* Warnings */}
            {isAlmostFull && (
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  This course is almost full with only {spotsRemaining} spots remaining. 
                  Enroll quickly to secure your spot!
                </AlertDescription>
              </Alert>
            )}
          </div>
        )}

        {!enrollmentSuccess && (
          <DialogFooter>
            <Button variant="outline" onClick={onClose} disabled={isEnrolling}>
              Cancel
            </Button>
            <Button 
              onClick={handleEnroll} 
              disabled={isEnrolling}
              className="min-w-[120px]"
            >
              {isEnrolling ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Enrolling...
                </>
              ) : (
                'Confirm Enrollment'
              )}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
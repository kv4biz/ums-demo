import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/dialog';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Separator } from '../ui/separator';
import { Alert, AlertDescription } from '../ui/alert';
import { 
  Upload, 
  FileText, 
  X, 
  Calendar, 
  Clock, 
  AlertTriangle,
  CheckCircle,
  Info
} from 'lucide-react';

interface Assignment {
  id: number;
  title: string;
  course: string;
  courseCode: string;
  dueDate: string;
  dueTime: string;
  description: string;
  totalPoints: number;
  attachments?: string[];
}

interface SubmissionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  assignment: Assignment | null;
}

export function SubmissionDialog({ isOpen, onClose, assignment }: SubmissionDialogProps) {
  const [submissionText, setSubmissionText] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  if (!assignment) return null;

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate file upload progress
    for (let i = 0; i <= 100; i += 10) {
      setUploadProgress(i);
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    // Simulate submission process
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setSubmissionSuccess(true);
    
    // Close dialog after showing success message
    setTimeout(() => {
      setSubmissionSuccess(false);
      setSubmissionText('');
      setUploadedFiles([]);
      setUploadProgress(0);
      onClose();
    }, 3000);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getTotalFileSize = () => {
    return uploadedFiles.reduce((total, file) => total + file.size, 0);
  };

  const getDaysUntilDue = () => {
    const today = new Date();
    const due = new Date(assignment.dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const daysLeft = getDaysUntilDue();
  const isOverdue = daysLeft < 0;
  const isDueSoon = daysLeft <= 1 && daysLeft >= 0;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl">
            {submissionSuccess ? 'Assignment Submitted!' : 'Submit Assignment'}
          </DialogTitle>
          <DialogDescription>
            {submissionSuccess 
              ? 'Your assignment has been successfully submitted.'
              : `Submit your work for ${assignment.title}`
            }
          </DialogDescription>
        </DialogHeader>

        {submissionSuccess ? (
          <div className="flex flex-col items-center justify-center py-8 space-y-4">
            <CheckCircle className="h-16 w-16 text-green-600" />
            <div className="text-center">
              <h3 className="text-lg font-medium">Submission Successful!</h3>
              <p className="text-muted-foreground">
                Your assignment has been submitted on time.
              </p>
              <div className="mt-4 p-3 bg-muted rounded-lg">
                <p className="text-sm">
                  <strong>Submitted:</strong> {new Date().toLocaleString()}
                </p>
                <p className="text-sm">
                  <strong>Files:</strong> {uploadedFiles.length} file(s)
                </p>
                <p className="text-sm">
                  <strong>Total Size:</strong> {formatFileSize(getTotalFileSize())}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Assignment Details */}
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-medium">{assignment.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {assignment.course} ({assignment.courseCode}) • {assignment.totalPoints} points
                </p>
              </div>

              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Due: {assignment.dueDate}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span>{assignment.dueTime}</span>
                </div>
                <Badge 
                  variant={isOverdue ? "destructive" : isDueSoon ? "destructive" : "secondary"}
                >
                  {isOverdue ? `${Math.abs(daysLeft)} days overdue` : 
                   isDueSoon ? (daysLeft === 0 ? 'Due today' : 'Due tomorrow') : 
                   `${daysLeft} days left`}
                </Badge>
              </div>

              <Alert variant={isOverdue ? "destructive" : isDueSoon ? "destructive" : "default"}>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  {isOverdue ? (
                    <>
                      <strong>This assignment is overdue.</strong> Late submissions may be penalized.
                    </>
                  ) : isDueSoon ? (
                    <>
                      <strong>This assignment is due soon!</strong> Make sure to submit before the deadline.
                    </>
                  ) : (
                    <>
                      <strong>Assignment Description:</strong> {assignment.description}
                    </>
                  )}
                </AlertDescription>
              </Alert>
            </div>

            <Separator />

            {/* Assignment Materials */}
            {assignment.attachments && assignment.attachments.length > 0 && (
              <div className="space-y-3">
                <Label>Assignment Materials</Label>
                <div className="flex flex-wrap gap-2">
                  {assignment.attachments.map((attachment, index) => (
                    <Button key={index} variant="outline" size="sm">
                      <FileText className="h-3 w-3 mr-1" />
                      {attachment}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Submission Text */}
            <div className="space-y-3">
              <Label htmlFor="submission-text">Written Response</Label>
              <Textarea
                id="submission-text"
                placeholder="Enter your written response here..."
                value={submissionText}
                onChange={(e) => setSubmissionText(e.target.value)}
                className="min-h-[120px]"
                disabled={isSubmitting}
              />
              <p className="text-xs text-muted-foreground">
                {submissionText.length} characters
              </p>
            </div>

            {/* File Upload */}
            <div className="space-y-3">
              <Label>File Attachments</Label>
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                <input
                  type="file"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                  accept=".pdf,.doc,.docx,.txt,.zip,.jpg,.png"
                  disabled={isSubmitting}
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">
                    Click to upload files or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    PDF, DOC, TXT, ZIP, JPG, PNG up to 10MB each
                  </p>
                </label>
              </div>

              {/* Uploaded Files */}
              {uploadedFiles.length > 0 && (
                <div className="space-y-2">
                  <Label>Uploaded Files ({uploadedFiles.length})</Label>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {uploadedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-muted rounded">
                        <div className="flex items-center space-x-2">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm truncate">{file.name}</span>
                          <Badge variant="secondary" className="text-xs">
                            {formatFileSize(file.size)}
                          </Badge>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(index)}
                          disabled={isSubmitting}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Total size: {formatFileSize(getTotalFileSize())}
                  </p>
                </div>
              )}
            </div>

            {/* Upload Progress */}
            {isSubmitting && uploadProgress > 0 && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Uploading files...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <Progress value={uploadProgress} className="h-2" />
              </div>
            )}

            {/* Submission Requirements */}
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription className="text-xs">
                <strong>Before submitting:</strong>
                <ul className="list-disc list-inside mt-1 space-y-1">
                  <li>Ensure all required files are uploaded</li>
                  <li>Check that your written response is complete</li>
                  <li>Review assignment requirements one more time</li>
                  <li>Late submissions may result in grade penalties</li>
                </ul>
              </AlertDescription>
            </Alert>
          </div>
        )}

        {!submissionSuccess && (
          <DialogFooter>
            <Button variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit} 
              disabled={isSubmitting || (submissionText.trim() === '' && uploadedFiles.length === 0)}
              className="min-w-[120px]"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Submitting...
                </>
              ) : (
                'Submit Assignment'
              )}
            </Button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
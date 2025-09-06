import React from 'react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { 
  AlertCircle, 
  RefreshCw, 
  Mail, 
  HelpCircle,
  Shield,
  Eye,
  EyeOff
} from 'lucide-react';
import { useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

interface LoginErrorProps {
  errorType: 'invalid_credentials' | 'account_locked' | 'network_error' | 'session_expired';
  onRetry: () => void;
  onForgotPassword: () => void;
  onContactSupport: () => void;
}

export function LoginError({ errorType, onRetry, onForgotPassword, onContactSupport }: LoginErrorProps) {
  const [showRetryForm, setShowRetryForm] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const getErrorDetails = () => {
    switch (errorType) {
      case 'invalid_credentials':
        return {
          title: 'Login Failed',
          description: 'The email address or password you entered is incorrect. Please check your credentials and try again.',
          icon: AlertCircle,
          severity: 'destructive' as const,
          canRetry: true,
          showForm: true
        };
      case 'account_locked':
        return {
          title: 'Account Temporarily Locked',
          description: 'Your account has been temporarily locked due to multiple failed login attempts. Please wait 15 minutes before trying again or reset your password.',
          icon: Shield,
          severity: 'destructive' as const,
          canRetry: false,
          showForm: false
        };
      case 'network_error':
        return {
          title: 'Connection Problem',
          description: 'Unable to connect to the server. Please check your internet connection and try again.',
          icon: RefreshCw,
          severity: 'default' as const,
          canRetry: true,
          showForm: false
        };
      case 'session_expired':
        return {
          title: 'Session Expired',
          description: 'Your session has expired for security reasons. Please log in again to continue.',
          icon: AlertCircle,
          severity: 'default' as const,
          canRetry: true,
          showForm: true
        };
      default:
        return {
          title: 'Login Error',
          description: 'An unexpected error occurred. Please try again.',
          icon: AlertCircle,
          severity: 'destructive' as const,
          canRetry: true,
          showForm: false
        };
    }
  };

  const errorDetails = getErrorDetails();
  const ErrorIcon = errorDetails.icon;

  const handleRetrySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      onRetry();
    }
  };

  const getTimeRemaining = () => {
    // This would normally come from the server
    return '12 minutes';
  };

  return (
    <div className="space-y-6">
      {/* Main Error Alert */}
      <Alert variant={errorDetails.severity}>
        <ErrorIcon className="h-4 w-4" />
        <AlertTitle>{errorDetails.title}</AlertTitle>
        <AlertDescription className="mt-2">
          {errorDetails.description}
        </AlertDescription>
      </Alert>

      {/* Additional Information Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center space-x-2">
            <HelpCircle className="h-5 w-5" />
            <span>What can you do?</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {errorType === 'invalid_credentials' && (
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>
                <div>
                  <p className="font-medium">Double-check your credentials</p>
                  <p className="text-sm text-muted-foreground">
                    Make sure your email address and password are correct. Remember that passwords are case-sensitive.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>
                <div>
                  <p className="font-medium">Check your keyboard settings</p>
                  <p className="text-sm text-muted-foreground">
                    Ensure Caps Lock is off and you're using the correct keyboard layout.
                  </p>
                </div>
              </div>
            </div>
          )}

          {errorType === 'account_locked' && (
            <div className="space-y-3">
              <Alert>
                <Shield className="h-4 w-4" />
                <AlertDescription>
                  <strong>Account will be unlocked in:</strong> {getTimeRemaining()}
                </AlertDescription>
              </Alert>
              <div className="flex items-start space-x-3">
                <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>
                <div>
                  <p className="font-medium">Wait for automatic unlock</p>
                  <p className="text-sm text-muted-foreground">
                    Your account will automatically unlock after the lockout period expires.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>
                <div>
                  <p className="font-medium">Reset your password immediately</p>
                  <p className="text-sm text-muted-foreground">
                    Use the password reset option to regain access to your account right away.
                  </p>
                </div>
              </div>
            </div>
          )}

          {errorType === 'network_error' && (
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>
                <div>
                  <p className="font-medium">Check your internet connection</p>
                  <p className="text-sm text-muted-foreground">
                    Make sure you're connected to the internet and the connection is stable.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>
                <div>
                  <p className="font-medium">Try a different network</p>
                  <p className="text-sm text-muted-foreground">
                    If you're on Wi-Fi, try switching to mobile data or vice versa.
                  </p>
                </div>
              </div>
            </div>
          )}

          {errorType === 'session_expired' && (
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>
                <div>
                  <p className="font-medium">This is a security feature</p>
                  <p className="text-sm text-muted-foreground">
                    Sessions expire automatically to protect your account from unauthorized access.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>
                <div>
                  <p className="font-medium">Simply log in again</p>
                  <p className="text-sm text-muted-foreground">
                    Enter your credentials below to create a new secure session.
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Retry Form */}
      {errorDetails.showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Try Again</CardTitle>
            <CardDescription>Enter your credentials to retry login</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleRetrySubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="retry-email">Email Address</Label>
                <Input
                  id="retry-email"
                  type="email"
                  placeholder="your.email@university.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="retry-password">Password</Label>
                <div className="relative">
                  <Input
                    id="retry-password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={!email || !password}>
                Sign In
              </Button>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        {errorDetails.canRetry && !errorDetails.showForm && (
          <Button onClick={onRetry} className="flex-1">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
        )}
        
        <Button variant="outline" onClick={onForgotPassword} className="flex-1">
          <Mail className="h-4 w-4 mr-2" />
          Reset Password
        </Button>
        
        <Button variant="outline" onClick={onContactSupport} className="flex-1">
          <HelpCircle className="h-4 w-4 mr-2" />
          Contact Support
        </Button>
      </div>

      {/* Additional Help */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground">
          Need immediate assistance? Call the IT Help Desk at{' '}
          <span className="font-medium">(555) 123-HELP</span> or email{' '}
          <span className="font-medium">support@university.edu</span>
        </p>
      </div>
    </div>
  );
}
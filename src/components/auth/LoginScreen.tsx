import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Alert, AlertDescription } from '../ui/alert';
import { useAuth } from './AuthContext';
import { 
  GraduationCap, 
  Lock, 
  User, 
  Eye, 
  EyeOff,
  AlertCircle,
  Loader2
} from 'lucide-react';
import universityImage from 'figma:asset/07ac1ca39260539acf724666810ae291031a5979.png';

export function LoginScreen() {
  const [matricNumber, setMatricNumber] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!matricNumber || !password) {
      setError('Please enter both matric number and password');
      return;
    }

    const success = await login(matricNumber, password);
    if (!success) {
      setError('Invalid matric number or password. Please try again.');
    }
  };

  const handleDemoLogin = () => {
    setMatricNumber('UMS/CS/2022/001');
    setPassword('password123');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Background Image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <div 
          className="w-full bg-cover bg-center bg-no-repeat relative"
          style={{ backgroundImage: `url(${universityImage})` }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40" />
          
          {/* Content Overlay */}
          <div className="relative z-10 flex flex-col justify-end p-12 text-white">
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/20 backdrop-blur-sm rounded-lg">
                  <GraduationCap className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl font-medium">U.M.S Portal</h1>
              </div>
              <h2 className="text-2xl font-medium">Welcome to Your Academic Journey</h2>
              <p className="text-lg text-white/90 max-w-md">
                Access your courses, grades, assignments, and everything you need for academic success.
              </p>
              <div className="flex items-center space-x-2 text-sm text-white/80">
                <div className="h-2 w-2 bg-white/60 rounded-full" />
                <span>University Management System</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile Header */}
          <div className="lg:hidden text-center space-y-4">
            <div className="flex items-center justify-center space-x-2">
              <div className="p-3 bg-primary rounded-lg">
                <GraduationCap className="h-8 w-8 text-primary-foreground" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl">U.M.S Portal</h1>
              <p className="text-muted-foreground">University Management System</p>
            </div>
          </div>

          {/* Login Form */}
          <div className="space-y-6">
            <div className="space-y-2 text-center lg:text-left">
              <h2 className="text-2xl lg:text-3xl">Welcome back</h2>
              <p className="text-muted-foreground">
                Enter your credentials to access your student portal
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="matricNumber">Matric Number</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="matricNumber"
                    type="text"
                    placeholder="UMS/CS/2022/001"
                    value={matricNumber}
                    onChange={(e) => setMatricNumber(e.target.value)}
                    className="pl-10 h-12"
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10 h-12"
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    disabled={isLoading}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" id="remember" className="rounded border-border" />
                  <Label htmlFor="remember" className="text-sm text-muted-foreground">
                    Remember me
                  </Label>
                </div>
                <a href="#" className="text-sm text-primary hover:underline">
                  Forgot password?
                </a>
              </div>

              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <Button 
                type="submit" 
                className="w-full h-12" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </Button>
            </form>

            <div className="space-y-4">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">For Demo</span>
                </div>
              </div>

              <Button 
                variant="outline" 
                className="w-full h-12" 
                onClick={handleDemoLogin}
                disabled={isLoading}
              >
                Use Demo Credentials
              </Button>
            </div>

            {/* Demo Info Card */}
            <Card className="bg-muted/50 border-muted">
              <CardContent className="p-4">
                <h4 className="font-medium mb-2">Demo Credentials</h4>
                <div className="space-y-1 text-sm text-muted-foreground">
                  <p><strong>Matric Number:</strong> UMS/CS/2022/001</p>
                  <p><strong>Password:</strong> password123</p>
                </div>
              </CardContent>
            </Card>

            <div className="text-center text-sm text-muted-foreground">
              <p>
                Having trouble logging in?{' '}
                <a href="#" className="text-primary hover:underline">
                  Contact IT Support
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
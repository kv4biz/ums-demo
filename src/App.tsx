import React, { useState } from "react";
import { AuthProvider, useAuth } from "./components/auth/AuthContext";
import { LoginScreen } from "./components/auth/LoginScreen";
import { Navigation } from "./components/Navigation";
import { DashboardScreen } from "./components/DashboardScreen";
import { EnrollmentScreen } from "./components/EnrollmentScreen";
import { GradesScreen } from "./components/GradesScreen";
import { ScheduleScreen } from "./components/ScheduleScreen";
import { AttendanceScreen } from "./components/AttendanceScreen";
import { AssignmentsScreen } from "./components/AssignmentsScreen";
import { LibraryScreen } from "./components/LibraryScreen";
import { PaymentScreen } from "./components/PaymentScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { AnnouncementScreen } from "./components/AnnouncementScreen";
import { EnrollmentDialog } from "./components/dialogs/EnrollmentDialog";
import { SubmissionDialog } from "./components/dialogs/SubmissionDialog";
import { LoginError } from "./components/errors/LoginError";
import { SystemError } from "./components/errors/SystemError";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";

function AppContent() {
  const { user, logout, isLoading } = useAuth();
  const [activeScreen, setActiveScreen] = useState("dashboard");
  const [activeDialog, setActiveDialog] = useState<string | null>(null);
  const [dialogData, setDialogData] = useState<any>(null);
  const [showErrorDemo, setShowErrorDemo] = useState(false);
  const [showAnnouncements, setShowAnnouncements] = useState(false);
  const [errorType, setErrorType] = useState<"login" | "system">("login");
  const [loginErrorType, setLoginErrorType] = useState<"invalid_credentials" | "account_locked" | "network_error" | "session_expired">(
    "invalid_credentials"
  );
  const [systemErrorType, setSystemErrorType] = useState<"server_error" | "maintenance" | "database_error" | "service_unavailable">("server_error");

  // Show loading screen while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  // Show login screen if user is not authenticated
  if (!user) {
    return <LoginScreen />;
  }

  const openDialog = (dialogType: string, data?: any) => {
    setActiveDialog(dialogType);
    setDialogData(data);
  };

  const closeDialog = () => {
    setActiveDialog(null);
    setDialogData(null);
  };

  const handleNotificationClick = () => {
    setActiveScreen("announcements");
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case "dashboard":
        return <DashboardScreen />;
      case "enrollment":
        return <EnrollmentScreen onOpenDialog={openDialog} />;
      case "grades":
        return <GradesScreen />;
      case "schedule":
        return <ScheduleScreen />;
      case "attendance":
        return <AttendanceScreen />;
      case "assignments":
        return <AssignmentsScreen onOpenDialog={openDialog} />;
      case "library":
        return <LibraryScreen />;
      case "payments":
        return <PaymentScreen />;
      case "profile":
        return <ProfileScreen />;
      case "announcements":
        return <AnnouncementScreen />;
      default:
        return <DashboardScreen />;
    }
  };

  if (showErrorDemo) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation activeScreen="error-demo" onScreenChange={setActiveScreen} onNotificationClick={handleNotificationClick} onLogout={logout}>
          <div className="max-w-4xl mx-auto p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h1>Error Components Demo</h1>
                <p className="text-muted-foreground">Demonstrating error handling components</p>
              </div>
              <Button variant="outline" onClick={() => setShowErrorDemo(false)}>
                Back to Portal
              </Button>
            </div>

            <Tabs value={errorType} onValueChange={(value) => setErrorType(value as "login" | "system")}>
              <TabsList>
                <TabsTrigger value="login">Login Errors</TabsTrigger>
                <TabsTrigger value="system">System Errors</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3>Login Error Types</h3>
                      <div className="flex space-x-2">
                        {(["invalid_credentials", "account_locked", "network_error", "session_expired"] as const).map((type) => (
                          <Button
                            key={type}
                            variant={loginErrorType === type ? "default" : "outline"}
                            size="sm"
                            onClick={() => setLoginErrorType(type)}
                          >
                            {type.replace("_", " ")}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <LoginError
                  errorType={loginErrorType}
                  onRetry={() => console.log("Retry login")}
                  onForgotPassword={() => console.log("Forgot password")}
                  onContactSupport={() => console.log("Contact support")}
                />
              </TabsContent>

              <TabsContent value="system" className="space-y-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3>System Error Types</h3>
                      <div className="flex space-x-2">
                        {(["server_error", "maintenance", "database_error", "service_unavailable"] as const).map((type) => (
                          <Button
                            key={type}
                            variant={systemErrorType === type ? "default" : "outline"}
                            size="sm"
                            onClick={() => setSystemErrorType(type)}
                          >
                            {type.replace("_", " ")}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <SystemError
                  errorType={systemErrorType}
                  onRetry={() => console.log("Retry system action")}
                  onReportIssue={() => console.log("Report issue")}
                />
              </TabsContent>
            </Tabs>
          </div>
        </Navigation>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeScreen={activeScreen} onScreenChange={setActiveScreen} onNotificationClick={handleNotificationClick} onLogout={logout}>
        {renderScreen()}
      </Navigation>

      {/* Demo Controls */}
      {/* <div className="fixed bottom-4 right-4 space-y-2 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowErrorDemo(true)}
          className="bg-background/80 backdrop-blur-sm"
        >
          View Error Components
        </Button>
        <div className="text-center">
          <Badge variant="secondary" className="text-xs">
            Wireframe Demo
          </Badge>
        </div>
      </div> */}

      {/* Dialogs */}
      <EnrollmentDialog isOpen={activeDialog === "enrollment"} onClose={closeDialog} course={dialogData} />

      <SubmissionDialog isOpen={activeDialog === "submission"} onClose={closeDialog} assignment={dialogData} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

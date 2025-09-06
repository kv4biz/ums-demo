import React, { useState, useEffect } from 'react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Copy, CheckCircle, RefreshCw, ExternalLink, AlertTriangle } from 'lucide-react';
import { ERROR_DETAILS, SYSTEM_SERVICES, STATUS_COLORS, STATUS_ICONS } from './errorConstants';

interface SystemErrorProps {
  errorType: keyof typeof ERROR_DETAILS;
  errorId?: string;
  onRetry: () => void;
  onReportIssue: () => void;
}

export function SystemError({ 
  errorType, 
  errorId = 'ERR-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
  onRetry, 
  onReportIssue 
}: SystemErrorProps) {
  const [copied, setCopied] = useState(false);
  const [nextRetryIn, setNextRetryIn] = useState(0);

  const errorDetails = ERROR_DETAILS[errorType];

  useEffect(() => {
    if (nextRetryIn > 0) {
      const timer = setTimeout(() => setNextRetryIn(nextRetryIn - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [nextRetryIn]);

  const handleRetry = () => {
    setNextRetryIn(errorDetails.retryDelay);
    onRetry();
  };

  const copyErrorId = () => {
    navigator.clipboard.writeText(errorId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getServiceStatus = (serviceKey: string) => {
    if (errorType === 'server_error' && serviceKey === 'auth') return 'degraded';
    if (errorType === 'database_error' && serviceKey === 'courses') return 'outage';
    if (errorType === 'service_unavailable' && serviceKey === 'files') return 'degraded';
    return 'operational';
  };

  return (
    <div className="space-y-6">
      <Alert variant={errorDetails.severity}>
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>{errorDetails.title}</AlertTitle>
        <AlertDescription className="mt-2">
          {errorDetails.description}
        </AlertDescription>
      </Alert>

      <Card>
        <CardHeader>
          <CardTitle>Error Details</CardTitle>
          <CardDescription>Reference this information when contacting support</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
            <div>
              <p className="font-medium">Error ID</p>
              <p className="text-sm text-muted-foreground font-mono">{errorId}</p>
            </div>
            <Button variant="outline" size="sm" onClick={copyErrorId}>
              {copied ? <CheckCircle className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            </Button>
          </div>

          <div className="space-y-2">
            <p className="font-medium">System Status</p>
            <div className="grid grid-cols-2 gap-2">
              {SYSTEM_SERVICES.map(({ service, key }) => {
                const status = getServiceStatus(key);
                return (
                  <div key={key} className="flex items-center justify-between p-2 bg-muted/50 rounded">
                    <span className="text-sm">{service}</span>
                    <Badge className={STATUS_COLORS[status as keyof typeof STATUS_COLORS]}>
                      {STATUS_ICONS[status as keyof typeof STATUS_ICONS]} {status}
                    </Badge>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex flex-col sm:flex-row gap-3">
        {errorDetails.canRetry && (
          <Button onClick={handleRetry} disabled={nextRetryIn > 0} className="flex-1">
            <RefreshCw className="h-4 w-4 mr-2" />
            {nextRetryIn > 0 ? `Retry in ${nextRetryIn}s` : 'Try Again'}
          </Button>
        )}
        <Button variant="outline" onClick={onReportIssue} className="flex-1">
          <ExternalLink className="h-4 w-4 mr-2" />
          Report Issue
        </Button>
      </div>
    </div>
  );
}
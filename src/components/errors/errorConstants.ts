export const ERROR_TYPES = {
  SERVER_ERROR: 'server_error',
  MAINTENANCE: 'maintenance',
  DATABASE_ERROR: 'database_error',
  SERVICE_UNAVAILABLE: 'service_unavailable'
} as const;

export const ERROR_DETAILS = {
  [ERROR_TYPES.SERVER_ERROR]: {
    title: 'Server Error',
    description: 'The server encountered an unexpected error and could not complete your request. Our technical team has been notified.',
    severity: 'destructive' as const,
    canRetry: true,
    retryDelay: 30
  },
  [ERROR_TYPES.MAINTENANCE]: {
    title: 'System Maintenance',
    description: 'The system is currently undergoing scheduled maintenance. Please check back later.',
    severity: 'default' as const,
    canRetry: false,
    retryDelay: 0
  },
  [ERROR_TYPES.DATABASE_ERROR]: {
    title: 'Database Connection Error',
    description: 'Unable to connect to the database. Your data is safe, but some features may be temporarily unavailable.',
    severity: 'destructive' as const,
    canRetry: true,
    retryDelay: 45
  },
  [ERROR_TYPES.SERVICE_UNAVAILABLE]: {
    title: 'Service Temporarily Unavailable',
    description: 'The service is experiencing high traffic or temporary issues. Please try again in a few minutes.',
    severity: 'default' as const,
    canRetry: true,
    retryDelay: 60
  }
};

export const SYSTEM_SERVICES = [
  { service: 'Authentication Service', key: 'auth' },
  { service: 'Course Management', key: 'courses' },
  { service: 'Grade Processing', key: 'grades' },
  { service: 'File Storage', key: 'files' }
];

export const STATUS_COLORS = {
  operational: 'bg-green-100 text-green-800',
  degraded: 'bg-yellow-100 text-yellow-800',
  outage: 'bg-red-100 text-red-800'
};

export const STATUS_ICONS = {
  operational: '✅',
  degraded: '⚠️',
  outage: '❌'
};
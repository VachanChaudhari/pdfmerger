export interface ToolInfo {
  id: string;
  name: string;
  description: string;
  icon: string;
  path: string;
  category: string;
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
  duration?: number;
}

export interface FileUpload {
  file: File;
  id: string;
  progress: number;
  status: 'pending' | 'processing' | 'success' | 'error';
  error?: string;
}

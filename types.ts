export interface AnalysisResult {
  explanation: string;
  generativePrompt: string;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  ANALYZING = 'ANALYZING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

export interface UploadedImage {
  base64: string;
  mimeType: string;
  previewUrl: string;
}
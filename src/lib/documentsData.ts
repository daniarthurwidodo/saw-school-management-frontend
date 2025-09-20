export interface Document {
  id: string;
  name: string;
  type: string;
  category: string;
  size: string;
  uploadedBy: string;
  uploadDate: string;
  lastModified: string;
  status: 'public' | 'private' | 'shared';
  downloads: number;
  tags: string[];
  description?: string;
}

export interface DocumentsData {
  documents: Document[];
  categories: string[];
  statuses: string[];
  fileTypes: string[];
}

export const fetchDocumentsData = async (): Promise<DocumentsData> => {
  try {
    const response = await fetch('/data/documents-data.json');
    if (!response.ok) {
      throw new Error('Failed to fetch documents data');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching documents data:', error);
    throw error;
  }
};
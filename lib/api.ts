// API Configuration for Static Website
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Helper function to make API calls
const apiCall = async (endpoint: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    
    if (!response.ok) {
      throw new Error('API request failed');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Website Data APIs
export const websiteAPI = {
  // Get all website data
  getAll: async () => {
    return apiCall('/website/all');
  },

  // Get officials/representatives
  getOfficials: async () => {
    return apiCall('/website/officials');
  },

  // Get gallery images
  getGallery: async () => {
    return apiCall('/website/gallery');
  },

  // Get certificates
  getCertificates: async () => {
    return apiCall('/certificates');
  },

  // Get infrastructure
  getInfrastructure: async () => {
    return apiCall('/infrastructure');
  },

  // Get historical data
  getHistorical: async () => {
    return apiCall('/historical');
  },

  // Get grampanchayat info
  getGrampanchayatInfo: async () => {
    return apiCall('/grampanchayat');
  },

  // Get documents (statistics)
  getDocuments: async () => {
    return apiCall('/documents');
  },

  // Get images by category
  getImagesByCategory: async (category: string) => {
    return apiCall(`/images?category=${category}`);
  },

  // Get hero images
  getHeroImages: async () => {
    return apiCall('/hero-images');
  },
};

export default websiteAPI;

import { authService } from './authService';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  count?: number;
}

class ApiService {
  // Helper pour les requêtes authentifiées
  private async authenticatedFetch<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
          ...authService.getAuthHeaders(),
          ...options.headers,
        },
      });

      const data = await response.json();

      // Si 401/403, déconnecter l'utilisateur
      if (response.status === 401 || response.status === 403) {
        authService.logout();
      }

      return data;
    } catch (error) {
      console.error('Erreur API:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur'
      };
    }
  }

  // Dashboard
  async getDashboardStats() {
    return this.authenticatedFetch('/dashboard/stats');
  }

  async getRecentQuotes(limit = 10) {
    return this.authenticatedFetch(`/dashboard/recent-quotes?limit=${limit}`);
  }

  async getRecentMessages(limit = 10) {
    return this.authenticatedFetch(`/dashboard/recent-messages?limit=${limit}`);
  }

  // Quotes
  async getQuotes(filters: { status?: string; limit?: number; offset?: number } = {}) {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.offset) params.append('offset', filters.offset.toString());

    return this.authenticatedFetch(`/quotes?${params.toString()}`);
  }

  async getQuoteById(id: string) {
    return this.authenticatedFetch(`/quotes/${id}`);
  }

  async updateQuote(id: string, updates: any) {
    return this.authenticatedFetch(`/quotes/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  }

  async deleteQuote(id: string) {
    return this.authenticatedFetch(`/quotes/${id}`, {
      method: 'DELETE',
    });
  }

  // Messages
  async getMessages(filters: { status?: string; urgency?: string; limit?: number; offset?: number } = {}) {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.urgency) params.append('urgency', filters.urgency);
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.offset) params.append('offset', filters.offset.toString());

    return this.authenticatedFetch(`/messages?${params.toString()}`);
  }

  async getMessageById(id: string) {
    return this.authenticatedFetch(`/messages/${id}`);
  }

  async updateMessage(id: string, updates: any) {
    return this.authenticatedFetch(`/messages/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  }

  async deleteMessage(id: string) {
    return this.authenticatedFetch(`/messages/${id}`, {
      method: 'DELETE',
    });
  }

  // Admins
  async getAdmins() {
    return this.authenticatedFetch('/admins');
  }

  async getAdminById(id: string) {
    return this.authenticatedFetch(`/admins/${id}`);
  }

  async createAdmin(adminData: { email: string; fullName: string; password: string; role: string }) {
    return this.authenticatedFetch('/admins', {
      method: 'POST',
      body: JSON.stringify(adminData),
    });
  }

  async updateAdmin(id: string, updates: { email?: string; fullName?: string; role?: string; isActive?: boolean }) {
    return this.authenticatedFetch(`/admins/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  }

  async changeAdminPassword(id: string, passwordData: { currentPassword: string; newPassword: string }) {
    return this.authenticatedFetch(`/admins/${id}/password`, {
      method: 'PUT',
      body: JSON.stringify(passwordData),
    });
  }

  async deleteAdmin(id: string) {
    return this.authenticatedFetch(`/admins/${id}`, {
      method: 'DELETE',
    });
  }

  async activateAdmin(id: string) {
    return this.authenticatedFetch(`/admins/${id}/activate`, {
      method: 'POST',
    });
  }

  // Testimonials
  async getTestimonials(filters: { featured?: boolean; limit?: number } = {}) {
    const params = new URLSearchParams();
    if (filters.featured) params.append('featured', 'true');
    if (filters.limit) params.append('limit', filters.limit.toString());

    return fetch(`${API_URL}/testimonials?${params.toString()}`)
      .then(res => res.json())
      .catch(error => ({
        success: false,
        error: 'Erreur de connexion au serveur'
      }));
  }

  async submitTestimonial(testimonialData: any) {
    try {
      const response = await fetch(`${API_URL}/testimonials`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(testimonialData),
      });

      return await response.json();
    } catch (error) {
      console.error('Erreur de soumission du témoignage:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur'
      };
    }
  }

  async getAdminTestimonials(filters: { status?: string; limit?: number; offset?: number } = {}) {
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.offset) params.append('offset', filters.offset.toString());

    return this.authenticatedFetch(`/testimonials/admin/all?${params.toString()}`);
  }

  async updateTestimonial(id: string, updates: any) {
    return this.authenticatedFetch(`/testimonials/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  }

  async deleteTestimonial(id: string) {
    return this.authenticatedFetch(`/testimonials/${id}`, {
      method: 'DELETE',
    });
  }

  // Content Management
  async getSiteContent(category?: string) {
    const url = category ? `/content/${category}` : '/content';
    return fetch(`${API_URL}${url}`)
      .then(res => res.json())
      .catch(error => ({
        success: false,
        error: 'Erreur de connexion au serveur'
      }));
  }

  async getAdminContent(filters: { category?: string; limit?: number; offset?: number } = {}) {
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.offset) params.append('offset', filters.offset.toString());

    return this.authenticatedFetch(`/content/admin/all?${params.toString()}`);
  }

  async updateSiteContent(sectionKey: string, updates: { content_value?: string; is_active?: boolean }) {
    return this.authenticatedFetch(`/content/${sectionKey}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  }

  // Site Settings
  async getPublicSettings() {
    return fetch(`${API_URL}/content/settings/public`)
      .then(res => res.json())
      .catch(error => ({
        success: false,
        error: 'Erreur de connexion au serveur'
      }));
  }

  async getAdminSettings(filters: { category?: string; limit?: number; offset?: number } = {}) {
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.limit) params.append('limit', filters.limit.toString());
    if (filters.offset) params.append('offset', filters.offset.toString());

    return this.authenticatedFetch(`/content/settings/admin/all?${params.toString()}`);
  }

  async updateSiteSetting(settingKey: string, value: string) {
    return this.authenticatedFetch(`/content/settings/${settingKey}`, {
      method: 'PATCH',
      body: JSON.stringify({ setting_value: value }),
    });
  }

  // Soumission publique (non authentifiée)
  async submitQuote(quoteData: any) {
    try {
      const response = await fetch(`${API_URL}/quotes`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(quoteData),
      });

      return await response.json();
    } catch (error) {
      console.error('Erreur de soumission:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur'
      };
    }
  }

  async submitMessage(messageData: any) {
    try {
      const response = await fetch(`${API_URL}/messages`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(messageData),
      });

      return await response.json();
    } catch (error) {
      console.error('Erreur de soumission:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur'
      };
    }
  }
}

export const apiService = new ApiService();
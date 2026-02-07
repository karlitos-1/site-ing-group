const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AdminUser {
  id: string;
  email: string;
  fullName: string;
  role: 'superadmin' | 'editor';
}

export interface AuthResponse {
  success: boolean;
  data?: {
    token: string;
    admin: AdminUser;
  };
  error?: string;
}

class AuthService {
  private TOKEN_KEY = 'ing_admin_token';
  private USER_KEY = 'ing_admin_user';

  // Connexion
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (data.success && data.data) {
        // Stocker le token et les infos utilisateur
        localStorage.setItem(this.TOKEN_KEY, data.data.token);
        localStorage.setItem(this.USER_KEY, JSON.stringify(data.data.admin));
      }

      return data;
    } catch (error) {
      console.error('Erreur de connexion:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur'
      };
    }
  }

  // Déconnexion
  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
    window.location.hash = '#home';
  }

  // Vérifier si connecté
  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  // Récupérer le token
  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  // Récupérer l'utilisateur actuel
  getCurrentUser(): AdminUser | null {
    const userStr = localStorage.getItem(this.USER_KEY);
    if (!userStr) return null;
    
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  }

  // Vérifier le token auprès du serveur
  async verifyToken(): Promise<boolean> {
    const token = this.getToken();
    if (!token) return false;

    try {
      const response = await fetch(`${API_URL}/auth/verify`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (data.success && data.data) {
        // Mettre à jour les infos utilisateur
        localStorage.setItem(this.USER_KEY, JSON.stringify(data.data.admin));
        return true;
      }

      // Token invalide, nettoyer
      this.logout();
      return false;
    } catch (error) {
      console.error('Erreur de vérification du token:', error);
      return false;
    }
  }

  // Changer le mot de passe
  async changePassword(currentPassword: string, newPassword: string): Promise<{ success: boolean; error?: string }> {
    const token = this.getToken();
    if (!token) {
      return { success: false, error: 'Non authentifié' };
    }

    try {
      const response = await fetch(`${API_URL}/auth/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      return await response.json();
    } catch (error) {
      console.error('Erreur de changement de mot de passe:', error);
      return {
        success: false,
        error: 'Erreur de connexion au serveur'
      };
    }
  }

  // Helper pour les requêtes API authentifiées
  getAuthHeaders(): HeadersInit {
    const token = this.getToken();
    return {
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : '',
    };
  }
}

export const authService = new AuthService();
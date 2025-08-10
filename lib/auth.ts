"use client";

export interface User {
  id: string;
  name: string;
  role: 'front_desk';
  email: string;
}

class AuthService {
  private currentUser: User | null = null;

  login(email: string, password: string): Promise<{ user: User; token: string }> {
    return new Promise((resolve, reject) => {
      // Mock authentication
      if (email === 'admin@clinic.com' && password === 'admin123') {
        const user: User = {
          id: '1',
          name: 'Sarah Johnson',
          role: 'front_desk',
          email: 'admin@clinic.com'
        };
        
        const token = 'mock-jwt-token-' + Date.now();
        this.currentUser = user;
        
        // Store in localStorage
        localStorage.setItem('clinic_token', token);
        localStorage.setItem('clinic_user', JSON.stringify(user));
        
        setTimeout(() => resolve({ user, token }), 500);
      } else {
        setTimeout(() => reject(new Error('Invalid credentials')), 500);
      }
    });
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('clinic_token');
    localStorage.removeItem('clinic_user');
  }

  getCurrentUser(): User | null {
    if (this.currentUser) return this.currentUser;
    
    const userStr = localStorage.getItem('clinic_user');
    if (userStr) {
      this.currentUser = JSON.parse(userStr);
    }
    
    return this.currentUser;
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('clinic_token');
  }
}

export const authService = new AuthService();
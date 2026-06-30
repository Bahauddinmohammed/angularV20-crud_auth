import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment';
import { API_ENDPOINTS } from '../../constants/api-endpoints';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient) { }

  userLogin(payload: any) {
    return this.http.post(`${environment.apiUrl}${API_ENDPOINTS.AUTH.LOGIN}`, payload);
  }
  getToken(): string | null {
    return localStorage.getItem('token')
  }
  isloggedIn(): boolean {
    return !!this.getToken()
  }
  logout(): void {
    localStorage.removeItem('token');
  }
}

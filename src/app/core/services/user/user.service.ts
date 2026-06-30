import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment';
import { API_ENDPOINTS } from '../../constants/api-endpoints';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  constructor(private http: HttpClient) { }

  getUser() {
    return this.http.get(`${environment.apiUrl}${API_ENDPOINTS.USER.GET}`)
  }
  addUser() { }
  updateUser() { }
  deleteUser() { }
}

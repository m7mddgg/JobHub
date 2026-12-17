import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }

  createUser(user: any) {
    return this.http.post('http://localhost:8080/api/users', user);
  }

  getUserById(id: number) {
    return this.http.get('http://localhost:8080/api/users/' + id);
  }

  updateUser(id: number, user: any) {
    return this.http.put('http://localhost:8080/api/users/' + id, user);
  }

  uploadCv(id: number, file: File) {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post(
      'http://localhost:8080/api/users/' + id + '/cv',
      formData,
      { responseType: 'text' }
    );
  }

  downloadCv(id: number) {
    return this.http.get(
      'http://localhost:8080/api/users/' + id + '/cv',
      { responseType: 'blob' }
    );
  }

}

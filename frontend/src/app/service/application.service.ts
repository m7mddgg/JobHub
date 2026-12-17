import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {

  constructor(private http: HttpClient) { }

  applyApplication(application: any) {
    return this.http.post(
      'http://localhost:8080/api/applications', application
    );
  }

  getAllApplicationsByUserId(userId: number) {
    return this.http.get(
      'http://localhost:8080/api/applications/user/' + userId
    );
  }

  getAllApplicationsByJobId(jobId: number) {
    return this.http.get(
      'http://localhost:8080/api/applications/job/' + jobId
    );
  }

  patchApplication(id: number, application: any) {
    return this.http.patch(
      'http://localhost:8080/api/applications/' + id, application
    );
  }

  getApplicationsByUserId(userId: number, pageNumber: number, pageSize: number) {
    return this.http.get(
      'http://localhost:8080/api/applications/user/' + userId +
      '/page?pageNumber=' + pageNumber + '&pageSize=' + pageSize
    );
  }

}

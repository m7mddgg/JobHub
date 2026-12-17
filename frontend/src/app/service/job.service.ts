import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class JobService {

  constructor(private http: HttpClient) { }

  getAllJobs() {
    return this.http.get('http://localhost:8080/api/jobs');
  }

  createJob(job: any) {
    return this.http.post('http://localhost:8080/api/jobs', job);
  }

  updateJob(id: number, job: any) {
    return this.http.put('http://localhost:8080/api/jobs/' + id, job);
  }

  patchJob(id: number, job: any) {
    return this.http.patch('http://localhost:8080/api/jobs/' + id, job);
  }

  deleteJob(id: number) {
    return this.http.delete('http://localhost:8080/api/jobs/' + id);
  }

}

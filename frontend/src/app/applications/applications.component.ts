import { Component, OnInit } from '@angular/core';
import { ApplicationService } from '../service/application.service';

@Component({
  selector: 'app-applications',
  templateUrl: './applications.component.html',
  styleUrls: ['./applications.component.css']
})
export class ApplicationsComponent implements OnInit {

  applications: any[] = [];

  userId = 1;

  constructor(
    private applicationService: ApplicationService
  ) { }

  ngOnInit(): void {
    this.getApplications();
  }

  getApplications(): void {

    this.applicationService
      .getAllApplicationsByUserId(this.userId)
      .subscribe({

        next: (data: any) => {
          this.applications = data;
        },

        error: error => {
          console.log(error);
        }

      });

  }

  getApplicationsCount(status: string): number {

    return this.applications.filter(
      application => application.status === status
    ).length;

  }

}

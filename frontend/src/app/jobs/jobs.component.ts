import { Component, OnInit } from '@angular/core';
import { JobService } from '../service/job.service';
import { ApplicationService } from '../service/application.service';

@Component({
  selector: 'app-jobs',
  templateUrl: './jobs.component.html',
  styleUrls: ['./jobs.component.css']
})
export class JobsComponent implements OnInit {

  jobs: any[] = [];

  userId = 1;

  message = '';
  errorMessage = '';

  constructor(
    private jobService: JobService,
    private applicationService: ApplicationService
  ) { }

  ngOnInit(): void {
    this.getAllJobs();
  }

  getAllJobs(): void {

    this.jobService.getAllJobs().subscribe({

      next: (data: any) => {
        this.jobs = data;
      },

      error: error => {
        this.errorMessage = 'Unable to load jobs';
        console.log(error);
      }

    });

  }

  applyForJob(jobId: number): void {

    this.message = '';
    this.errorMessage = '';

    const application = {
      userId: this.userId,
      jobId: jobId
    };

    this.applicationService.applyApplication(application).subscribe({

      next: response => {
        this.message = 'Application submitted successfully';
        console.log(response);
      },

      error: error => {
        this.errorMessage =
          'You have already applied or an error occurred';

        console.log(error);
      }

    });

  }

}

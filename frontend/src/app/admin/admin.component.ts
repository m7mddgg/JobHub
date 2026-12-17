import { Component, OnInit } from '@angular/core';
import { JobService } from '../service/job.service';
import { ApplicationService } from '../service/application.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {

  jobs: any[] = [];
  applications: any[] = [];

  selectedJobId: number | null = null;

  job: any = {
    title: '',
    company: '',
    description: '',
    requiredSkills: '',
    salary: null,
    location: '',
    jobType: ''
  };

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

  createJob(): void {

    this.message = '';
    this.errorMessage = '';

    this.jobService.createJob(this.job).subscribe({

      next: response => {

        this.message = 'Job created successfully';

        this.resetJobForm();
        this.getAllJobs();

      },

      error: error => {

        this.errorMessage = 'Failed to create job';
        console.log(error);

      }

    });

  }

  editJob(job: any): void {

    this.job = {
      id: job.id,
      title: job.title,
      company: job.company,
      description: job.description,
      requiredSkills: job.requiredSkills,
      salary: job.salary,
      location: job.location,
      jobType: job.jobType
    };

  }

  updateJob(): void {

    this.jobService.updateJob(this.job.id, this.job).subscribe({

      next: response => {

        this.message = 'Job updated successfully';

        this.resetJobForm();
        this.getAllJobs();

      },

      error: error => {

        this.errorMessage = 'Failed to update job';
        console.log(error);

      }

    });

  }

  deleteJob(id: number): void {

    this.jobService.deleteJob(id).subscribe({

      next: response => {

        this.message = 'Job deleted successfully';
        this.getAllJobs();

      },

      error: error => {

        this.errorMessage = 'Failed to delete job';
        console.log(error);

      }

    });

  }

  resetJobForm(): void {

    this.job = {
      title: '',
      company: '',
      description: '',
      requiredSkills: '',
      salary: null,
      location: '',
      jobType: ''
    };

  }

  getApplicationsByJobId(jobId: number): void {

    this.selectedJobId = jobId;
    this.applications = [];

    this.applicationService
      .getAllApplicationsByJobId(jobId)
      .subscribe({

        next: (data: any) => {
          this.applications = data;
        },

        error: error => {

          this.errorMessage = 'Unable to load applications';
          console.log(error);

        }

      });

  }

  updateApplicationStatus(id: number, status: string): void {

    const updates = {
      status: status
    };

    this.applicationService
      .patchApplication(id, updates)
      .subscribe({

        next: response => {

          this.message = 'Application status updated successfully';

          if (this.selectedJobId !== null) {
            this.getApplicationsByJobId(this.selectedJobId);
          }

        },

        error: error => {

          this.errorMessage = 'Failed to update application status';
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

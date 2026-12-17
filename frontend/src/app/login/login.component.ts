import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../service/auth.service';
import { JobService } from '../service/job.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  username = '';
  password = '';
  errorMessage = '';
  loading = false;

  constructor(private authService: AuthService,
              private jobService: JobService,
              private router: Router) { }

  login(): void {

    if (this.loading) return;

    this.loading = true;
    this.errorMessage = '';

    this.authService.login(this.username, this.password);

    this.jobService.getAllJobs().subscribe({

      next: jobs => {
        console.log(jobs);
        this.authService.markAuthenticated();
        this.loading = false;
        this.password = '';
        this.router.navigate(['/jobs']);
      },

      error: () => {
        this.authService.logout();
        this.loading = false;
        this.errorMessage = 'Login failed.';
      }

    });
  }

}

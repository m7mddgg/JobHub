import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../service/user.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  user: any = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
    specialization: '',
    skills: '',
    experience: ''
  };

  message = '';
  errorMessage = '';

  constructor(
    private userService: UserService,
    private router: Router
  ) { }

  register(): void {

    this.message = '';
    this.errorMessage = '';

    this.userService.createUser(this.user).subscribe({

      next: response => {
        this.message = 'Registration successful!';
        console.log(response);

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },

      error: error => {
        this.errorMessage = 'Registration failed!';
        console.log(error);
      }

    });

  }

}

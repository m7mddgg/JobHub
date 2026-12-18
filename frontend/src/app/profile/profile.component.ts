import { Component, OnInit } from '@angular/core';
import { UserService } from '../service/user.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  user: any = {};
  userId = 1;

  message = '';
  errorMessage = '';

  selectedFile!: File;

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.getUser();
  }

  getUser(): void {

    this.userService.getUserById(this.userId).subscribe({

      next: (data: any) => {
        this.user = data;
      },

      error: error => {
        this.errorMessage = 'Unable to load profile';
        console.log(error);
      }

    });

  }

  updateProfile(): void {

    this.message = '';
    this.errorMessage = '';

    this.userService.updateUser(this.userId, this.user).subscribe({

      next: response => {
        this.message = 'Profile updated successfully';
        console.log(response);
      },

      error: error => {
        this.errorMessage = 'Profile update failed';
        console.log(error);
      }

    });

  }

  onFileSelected(event: any): void {

    this.selectedFile = event.target.files[0];

    this.message = '';
    this.errorMessage = '';

  }

  uploadCv(): void {

    this.message = '';
    this.errorMessage = '';

    if (!this.selectedFile) {
      this.errorMessage = 'Please select a PDF file';
      return;
    }

    if (this.selectedFile.type !== 'application/pdf') {
      this.errorMessage = 'Only PDF files are allowed';
      return;
    }

    if (this.selectedFile.size > 2 * 1024 * 1024) {
      this.errorMessage = 'File size must not exceed 2 MB';
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {

      try {

        localStorage.setItem(
          'jobhub_cv_' + this.userId,
          reader.result as string
        );

        this.message = 'CV uploaded successfully';

      } catch (error) {

        this.errorMessage = 'Unable to save CV';

      }

    };

    reader.onerror = () => {
      this.errorMessage = 'Unable to read CV';
    };

    reader.readAsDataURL(this.selectedFile);

  }

  downloadCv(): void {

    this.message = '';
    this.errorMessage = '';

    const cv = localStorage.getItem(
      'jobhub_cv_' + this.userId
    );

    if (!cv) {
      this.errorMessage = 'No CV uploaded yet';
      return;
    }

    const link = document.createElement('a');

    link.href = cv;
    link.download = 'my-cv.pdf';
    link.click();

    this.message = 'CV downloaded successfully';

  }

}

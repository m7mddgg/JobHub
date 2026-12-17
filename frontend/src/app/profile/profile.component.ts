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
  selectedFile!: File;
  onFileSelected(event: any): void {
  this.selectedFile = event.target.files[0];
  }
  uploadCv(): void {

  if (!this.selectedFile) {
    this.errorMessage = 'Please select a PDF file';
    return;
  }

  this.userService.uploadCv(this.userId, this.selectedFile)
    .subscribe({

      next: response => {
        this.message = 'CV uploaded successfully';
        this.errorMessage = '';
      },

      error: error => {
        this.errorMessage = 'CV upload failed';
        console.log(error);
      }

    });
  }
  downloadCv(): void {

  this.userService.downloadCv(this.userId).subscribe({

    next: (response: Blob) => {

      const fileURL = window.URL.createObjectURL(response);

      const link = document.createElement('a');

      link.href = fileURL;
      link.download = 'my-cv.pdf';

      link.click();

      window.URL.revokeObjectURL(fileURL);

    },

    error: error => {
      this.errorMessage = 'CV download failed';
      console.log(error);
    }

  });

}

}

import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { LoginService } from '../services/login.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export default class RegisterComponent {

  form!: FormGroup;
  submitted = false;
  loading = false;
  showAlert = false;
  alertType: 'success' | 'error' = 'success';
  notificationMessage = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private loginService: LoginService
  ) { }

  ngOnInit(): void {
    this.form = this.fb.group({
      firstName: [''],
      lastName: [''],
      username: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      terms: [true, Validators.requiredTrue]
    });
  }

  get f() {
    return this.form.controls;
  }

  onSubmit() {
    this.submitted = true;
    this.loading = true;

    if (this.form.invalid) {
      this.loading = false;
      return;
    }

    const payload = {
      username: this.form.value.username,
      password: this.form.value.password
    };

    this.loginService.register(payload).subscribe({
      next: () => {
        this.loading = false;

        this.showNotification(true, 'Registration successful. Please login.');
      },
      error: (error) => {
        this.loading = false;

        this.showNotification(
          false,
          error?.error?.error?.message || 'Registration failed.'
        );

        this.submitted = false;
      }
    });
  }

  showNotification(success: boolean, message: string) {
    this.showAlert = true;
    this.alertType = success ? 'success' : 'error';
    this.notificationMessage = message;

    if (success) {
      setTimeout(() => {
        this.router.navigate(['/login']);
      }, 1000);
    }
    setTimeout(() => {
      this.showAlert = false;
    }, 3000);
  }
}

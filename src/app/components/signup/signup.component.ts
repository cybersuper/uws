// src/app/components/signup/signup.component.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserDTO } from '../../interfaces/user';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {
  signupForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit(): void {}

  passwordMatchValidator(form: FormGroup) {
    return form.get('password')?.value === form.get('confirmPassword')?.value
      ? null : { 'mismatch': true };
  }

  onSubmit(): void {
    if (this.signupForm.valid) {
      const nameParts = this.signupForm.value.name.trim().split(' ');
      const firstName = nameParts.shift() || '';
      const lastName = nameParts.join(' ') || '';

      const userData: UserDTO = {
        firstName: firstName,
        lastName: lastName,
        email: this.signupForm.value.email,
        password: this.signupForm.value.password,
        role: 'USER',
        address: null,
        phoneNumber: null
      };
      
      this.authService.register(userData).subscribe({
        next: (response) => {
          // The response is now a plain text string
          console.log('Signup successful', response);
          alert('Registration successful: ' + response);
          this.router.navigate(['/login']);
        },
        error: (error) => {
          // This block will now only be triggered by actual errors (e.g., 400 Bad Request)
          console.error('Signup failed', error);
          if (error.status === 400 && error.error) {
            alert('Registration failed: ' + error.error);
          } else {
            alert('Registration failed. Please try again.');
          }
        }
      });
    } else {
      console.log('Signup form is invalid');
      alert('Please fill out all required fields correctly.');
    }
  }
}
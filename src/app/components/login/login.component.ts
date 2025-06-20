import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router'; // Import RouterLink

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink], // Add RouterLink here
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  ngOnInit(): void {}

  onSubmit(): void {
    if (this.loginForm.valid) {
      console.log('Login Form Submitted:', this.loginForm.value);
      // Here you would typically send data to an authentication service
      // Example: this.authService.login(this.loginForm.value.email, this.loginForm.value.password).subscribe(
      //   response => {
      //     console.log('Login successful', response);
      //     this.router.navigate(['/']); // Redirect to home or dashboard
      //   },
      //   error => {
      //     console.error('Login failed', error);
      //     // Display error message to user
      //   }
      // );
      alert('Login attempt with: ' + JSON.stringify(this.loginForm.value)); // For demo
      this.router.navigate(['/']); // Redirect after "successful" login for demo
    } else {
      console.log('Login form is invalid');
      alert('Please fill in all required fields correctly.');
    }
  }
}
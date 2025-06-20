import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router'; // Import RouterLink

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink], // Add RouterLink here
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent implements OnInit {
  signupForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.signupForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit(): void {}

  // Custom validator for password match
  passwordMatchValidator(form: FormGroup) {
    return form.get('password')?.value === form.get('confirmPassword')?.value
      ? null : { 'mismatch': true };
  }

  onSubmit(): void {
    if (this.signupForm.valid) {
      console.log('Signup Form Submitted:', this.signupForm.value);
      // Here you would typically send data to an authentication service
      // Example: this.authService.signup(this.signupForm.value).subscribe(
      //   response => {
      //     console.log('Signup successful', response);
      //     this.router.navigate(['/login']); // Redirect to login page
      //   },
      //   error => {
      //     console.error('Signup failed', error);
      //     // Display error message to user
      //   }
      // );
      alert('Signup attempt with: ' + JSON.stringify(this.signupForm.value)); // For demo
      this.router.navigate(['/login']); // Redirect to login after "successful" signup for demo
    } else {
      console.log('Signup form is invalid');
      alert('Please fill in all required fields correctly and ensure passwords match.');
    }
  }
}
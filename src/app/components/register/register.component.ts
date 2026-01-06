import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CustomerService } from '../../services/customer.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  registerForm: any;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private customerService: CustomerService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      consumerNumber: ['', [
        Validators.required,
        Validators.pattern('^[0-9]{13}$')
      ]],
      fullName: ['', [
        Validators.required,
        Validators.pattern('^[a-zA-Z ]+$'),
        Validators.maxLength(50)
      ]],
      address: ['', [Validators.required, Validators.minLength(10)]],
      email: ['', [Validators.required, Validators.email]],
      mobileNumber: ['', [
        Validators.required,
        Validators.pattern('^[0-9]{10}$')
      ]],
      customerType: ['Residential', Validators.required],
      electricalSection: ['', Validators.required],
      userId: ['', [
        Validators.required,
        Validators.minLength(5),
        Validators.maxLength(20)
      ]],
      password: ['', [
        Validators.required,
        Validators.pattern(
          '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&]).{8,}$'
        )
      ]],
      confirmPassword: ['', Validators.required]
    });
  }

  submit() {
    console.log('Submit clicked');
    this.errorMessage = '';

    if (this.registerForm.invalid) return;

    if (this.registerForm.value.password !== this.registerForm.value.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    this.customerService.register(this.registerForm.value)
      .subscribe({
        next: (res: any) => {
          this.successMessage =
            `${res.message}
Customer ID: ${res.customerId}
Name: ${res.customerName}
Email: ${res.email}`;
          const userId = this.registerForm.value.userId; // ✅ store first

          this.router.navigate(['/home'], {
            queryParams: { userId: userId }
          });

          this.registerForm.reset(); // ✅ reset AFTER navigation

        },
        error: (err) => {
          this.errorMessage = err.error.message;
        }

      });
  }
}

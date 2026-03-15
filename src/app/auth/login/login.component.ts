import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { NzNotificationService } from 'ng-zorro-antd/notification';

interface FieldConfig {
  type: string;
  name: string;
  placeholder: string;
  icon: string;
  validators: any[];
}

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  isToggled = false;

  signInForm!: FormGroup;
  signUpForm!: FormGroup;

  // 🔥 Dynamic Config
  signInFields: FieldConfig[] = [
    { type: 'text', name: 'username', placeholder: 'Username', icon: '👤', validators: [Validators.required] },
    { type: 'password', name: 'password', placeholder: 'Password', icon: '🔒', validators: [Validators.required] }
  ];

  signUpFields: FieldConfig[] = [
    { type: 'text', name: 'name', placeholder: 'Name', icon: '👤', validators: [Validators.required] },
    { type: 'email', name: 'email', placeholder: 'Email', icon: '📧', validators: [Validators.required, Validators.email] },
    { type: 'password', name: 'password', placeholder: 'Password', icon: '🔒', validators: [Validators.required, Validators.minLength(6)] }
  ];

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
      private notification: NzNotificationService,
    private router: Router
  ) {
    this.signInForm = this.createForm(this.signInFields);
    this.signUpForm = this.createForm(this.signUpFields);
  }
  createForm(fields: FieldConfig[]): FormGroup {
    const group: any = {};
    fields.forEach(field => {
      group[field.name] = ['', field.validators];
    });
    return this.fb.group(group);
  }

  togglePanel() {
    this.isToggled = !this.isToggled;
  }

onLogin() {
  if (this.signInForm.valid) {

    const payload = {
      username: this.signInForm.value.username,
      password: this.signInForm.value.password
    };

    this.authService.login(payload).subscribe({
      next: (res: any) => {

        if (res === 'Login Successful') {

          this.notification.success(
            'Login Successful 🎉',
            'Welcome back! Redirecting to dashboard...'
          );

          this.signInForm.reset();

          setTimeout(() => {
            this.router.navigate(['/dashboard']);
          }, 1000);

        } else {

          this.notification.warning(
            'Login Failed ⚠️',
            res || 'Invalid username or password'
          );
        }
      },

      error: (err) => {

        this.notification.error(
          'Server Error ❌',
          'Something went wrong. Please try again later.'
        );

        console.error(err);
      }
    });
  }
}



onRegister() {
  if (this.signUpForm.valid) {

    const payload = {
      username: this.signUpForm.value.name,
      email: this.signUpForm.value.email,
      password: this.signUpForm.value.password
    };

    this.authService.register(payload).subscribe({
      next: (res: any) => {

      
        if (res === 'User Registered Successfully') {

          this.notification.success(
            'Registration Successful 🎉',
            'Your account has been created successfully.'
          );

          this.signUpForm.reset();
          this.togglePanel();

        } else {

          this.notification.warning(
            'Registration Failed ⚠️',
            res
          );
        }
      },
      error: (err) => {

        this.notification.error(
          'Server Error ❌',
          'Something went wrong. Please try again later.'
        );

        console.error(err);
      }
    });
  }
}





}
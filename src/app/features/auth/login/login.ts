import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../core/services/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  constructor(private authService: AuthService, private router: Router) { }
  private fb = inject(FormBuilder);
  ngOnInit(): void { }

  loginForm = this.fb.group({
    userName: ['', [Validators.required]],
    password: ['', [Validators.required]],
  });
  login() {
    console.log('its working')
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched()
      return;
    }
    console.log(this.loginForm.value);
    this.authService.userLogin(this.loginForm.value).subscribe({
      next: (response: any) => {
        console.log(response.token);
        localStorage.setItem('token', response.token);
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        console.log(error)
      }
    })
  }

}

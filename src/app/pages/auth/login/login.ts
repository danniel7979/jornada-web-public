import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../../core/services/auth';
import { LoginRequest } from '../../../core/models/auth.model';
import { environment } from
  '../../../../environments/environment';

@Component({
  selector: 'app-login',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {

  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly demoMode = environment.demo;

  readonly isSubmitting = signal(false);
  readonly errorMessage = signal('');

  readonly loginForm = this.formBuilder.nonNullable.group({
    email: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],
    password: [
      '',
      Validators.required
    ]
  });

  useDemoAccount(
    accountType: 'ADMIN' | 'EMPLOYEE'
  ): void {
    if (!this.demoMode) {
      return;
    }

    const email = accountType === 'ADMIN'
      ? 'admin.demo@jornadalaboral.test'
      : 'empleado.demo@jornadalaboral.test';

    this.loginForm.setValue({
      email,
      password: environment.demoPassword
    });

    this.errorMessage.set('');
  }

  submit(): void {
    this.errorMessage.set('');

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.errorMessage.set(
        'Introduce un correo y una contraseña válidos'
      );
      return;
    }

    const request: LoginRequest =
      this.loginForm.getRawValue();

    this.isSubmitting.set(true);

    this.authService.login(request).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.router.navigate(['/dashboard']);
      },
      error: (error: HttpErrorResponse) => {
        this.isSubmitting.set(false);

        if (error.status === 401) {
          this.errorMessage.set(
            'El correo o la contraseña son incorrectos'
          );
          return;
        }

        this.errorMessage.set(
          error.error?.detail ||
          error.error?.message ||
          'No se pudo iniciar sesión'
        );
      }
    });
  }

  fieldIsInvalid(fieldName: string): boolean {
    const field = this.loginForm.get(fieldName);

    return Boolean(
      field &&
      field.invalid &&
      (field.touched || field.dirty)
    );
  }
}
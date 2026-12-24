import { Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { RouterLink } from '@angular/router';

import { AuthService } from '../../../core/services/auth';
import { RegisterRequest } from '../../../core/models/auth.model';

@Component({
  selector: 'app-register',
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {

  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthService);

  readonly isSubmitting = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');

  readonly registerForm = this.formBuilder.nonNullable.group({
    companyName: [
      '',
      [
        Validators.required,
        Validators.maxLength(150)
      ]
    ],
    firstName: [
      '',
      [
        Validators.required,
        Validators.maxLength(80)
      ]
    ],
    lastName: [
      '',
      [
        Validators.required,
        Validators.maxLength(120)
      ]
    ],
    email: [
      '',
      [
        Validators.required,
        Validators.email,
        Validators.maxLength(180)
      ]
    ],
    password: [
      '',
      [
        Validators.required,
        Validators.minLength(8),
        Validators.maxLength(72)
      ]
    ],
    confirmPassword: [
      '',
      Validators.required
    ]
  });

  submit(): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.errorMessage.set(
        'Revisa los campos obligatorios'
      );
      return;
    }

    const formValue = this.registerForm.getRawValue();

    if (formValue.password !== formValue.confirmPassword) {
      this.errorMessage.set(
        'Las contraseñas no coinciden'
      );
      return;
    }

    const request: RegisterRequest = {
      companyName: formValue.companyName,
      firstName: formValue.firstName,
      lastName: formValue.lastName,
      email: formValue.email,
      password: formValue.password
    };

    this.isSubmitting.set(true);

    this.authService.register(request).subscribe({
      next: response => {
        this.isSubmitting.set(false);
        this.successMessage.set(response.message);
        this.registerForm.reset();
      },
      error: (error: HttpErrorResponse) => {
        this.isSubmitting.set(false);

        if (error.status === 409) {
          this.errorMessage.set(
            'Ya existe una cuenta con ese correo'
          );
          return;
        }

        this.errorMessage.set(
          error.error?.detail ||
          error.error?.message ||
          'No se pudo completar el registro'
        );
      }
    });
  }

  fieldIsInvalid(fieldName: string): boolean {
    const field = this.registerForm.get(fieldName);

    return Boolean(
      field &&
      field.invalid &&
      (field.touched || field.dirty)
    );
  }
}
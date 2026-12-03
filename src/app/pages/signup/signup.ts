import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  private fb = inject(FormBuilder);

  form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
    confirm: ['', Validators.required],
  });

  get mismatch() {
    const { password, confirm } = this.form.getRawValue();
    return this.form.controls.confirm.touched && password !== confirm;
  }

  invalid(name: 'name' | 'email' | 'password') {
    const c = this.form.controls[name];
    return c.touched && c.invalid;
  }

  submit() {
    this.form.markAllAsTouched();
    if (this.form.invalid || this.mismatch) return;
    alert('Form is valid. API connection comes next.');
  }
}
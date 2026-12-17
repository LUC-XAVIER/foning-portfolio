import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CONTACT_CHANNELS } from '../../core/data/profile.data';
import { MagneticDirective } from '../../shared/directives/magnetic.directive';
import { TiltGlowDirective } from '../../shared/directives/tilt-glow.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule, TiltGlowDirective, MagneticDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  readonly channels = CONTACT_CHANNELS;
  readonly copiedLabel = signal<string | null>(null);
  readonly submitted = signal(false);

  readonly inquiryForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    message: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(10)] }),
  });

  async copyChannel(value: string, label: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(value);
      this.copiedLabel.set(label);
      setTimeout(() => this.copiedLabel.set(null), 2200);
    } catch {
      this.copiedLabel.set(null);
    }
  }

  onSubmit(): void {
    if (this.inquiryForm.invalid) {
      this.inquiryForm.markAllAsTouched();
      return;
    }
    this.submitted.set(true);
    this.inquiryForm.reset();
  }

  resetForm(): void {
    this.submitted.set(false);
  }
}

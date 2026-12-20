import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  form: FormGroup;
  sending = false;
  status: 'idle' | 'success' | 'error' = 'idle';
  email = 'durgamahicherla@gmail.com';
copied = false;

async copyEmail() {
  try {
    await navigator.clipboard.writeText(this.email);
    this.copied = true;
    setTimeout(() => (this.copied = false), 2000);
  } catch {
    window.location.href = 'mailto:' + this.email;   // clipboard work avvakapothe fallback
  }
}

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  get f() {
    return this.form.controls;
  }

  async onSubmit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sending = true;
    this.status = 'idle';
    try {
      await emailjs.send(
        'service_uox2oy7',
        'template_j53vcmk',
        {
          from_name: this.form.value.name,
          reply_to: this.form.value.email,
          message: this.form.value.message
        },
        { publicKey: 'Xms7vBwvWVOAPfdwr' }
      );
      this.status = 'success';
      this.form.reset();
    } catch (error: any) {
     console.error('EmailJS error:', error);
     this.status = 'error';
    }
    this.sending = false;
  }
}
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FadeInDirective } from '../../shared/directives/fade-in.directive';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, FadeInDirective],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
})
export class ContactComponent {
  form = { name: '', email: '', message: '' };
  sent = false;

  onSubmit() {
    console.log('Form submitted:', this.form);
    this.sent = true;
    setTimeout(() => {
      this.sent = false;
      this.form = { name: '', email: '', message: '' };
    }, 3000);
  }
}
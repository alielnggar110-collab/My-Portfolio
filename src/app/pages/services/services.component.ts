import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FadeInDirective } from '../../shared/directives/fade-in.directive';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, FadeInDirective],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss'],
})
export class ServicesComponent {
  services = [
{ title: 'Front-end development', desc: 'Building modern and fast user interfaces using Angular and Tailwind CSS.', icon: 'fa-solid fa-laptop-code' },

{ title: 'Responsive design', desc: 'Websites that work perfectly on all devices, from mobile to large screens.', icon: 'fa-solid fa-mobile-screen-button' },

{ title: 'connect APIs', desc: 'Handling REST APIs and dynamically rendering data.', icon: 'fa-solid fa-plug' },

{ title: 'Improve performance', desc: 'Improving loading speed and website performance with best practices.', icon: 'fa-solid fa-gauge-high' },

{ title: 'Applications C++', desc: 'Building applications and software solutions in C++.', icon: 'fa-solid fa-terminal' },

{ title: 'Technical support', desc: 'Technical support and project maintenance after delivery.', icon: 'fa-solid fa-headset' },

];
}
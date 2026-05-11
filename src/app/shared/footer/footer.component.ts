import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  links = [
    { path: '', label: 'الرئيسية' },
    { path: 'about', label: 'عني' },
    { path: 'skills', label: 'المهارات' },
    { path: 'projects', label: 'المشاريع' },
    { path: 'contact', label: 'تواصل' },
  ];
}
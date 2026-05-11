import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FadeInDirective } from '../../shared/directives/fade-in.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, FadeInDirective],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss'],
})
export class SkillsComponent {
  categories = [
    {
      title: 'Frontend',
      icon: 'fa-solid fa-code',
      items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'SASS/SCSS']
    },
    {
      title: 'Frameworks & Libraries',
      icon: 'fa-solid fa-layer-group',
      items: ['Angular 19', 'Tailwind CSS', 'Bootstrap', 'RxJS']
    },
    {
      title: 'Tools & Others',
      icon: 'fa-solid fa-wrench',
      items: ['Git & GitHub', 'VS Code', 'REST APIs', 'Postman', 'Figma' , 'Swagger']
    },
  ];
}
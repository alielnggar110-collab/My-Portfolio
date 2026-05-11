import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FadeInDirective } from '../../shared/directives/fade-in.directive';
import Typed from 'typed.js';
import { NavbarComponent } from "../../shared/navbar/navbar.component";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, FadeInDirective, NavbarComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  @ViewChild('typedTarget') typedTarget!: ElementRef;
  private typed!: Typed;

  skills = [
    { name: 'HTML', percent: 90, icon: 'fa-brands fa-html5', color: '#e34f26' },
    { name: 'CSS', percent: 90, icon: 'fa-brands fa-css3-alt', color: '#1572b6' },
    { name: 'JavaScript', percent: 85, icon: 'fa-brands fa-js', color: '#f7df1e' },
    { name: 'TypeScript', percent: 75, icon: 'fa-brands fa-js', color: '#3178c6' },
    { name: 'Tailwind CSS', percent: 90, icon: 'fa-brands fa-css3', color: '#06b6d4' },
    { name: 'Bootstrap', percent: 80, icon: 'fa-brands fa-bootstrap', color: '#7952b3' },
    { name: 'C++', percent: 90, icon: 'fa-solid fa-code', color: '#00599c' },
    { name: 'Angular', percent: 80, icon: 'fa-brands fa-angular', color: '#dd0031' },
  ];

  folders = [
    { title: 'Projects: C++', lang: 'cpp', count: 3, icon: 'fa-solid fa-terminal' },
    { title: 'Projects: HTML/CSS/JS', lang: 'web', count: 5, icon: 'fa-brands fa-html5' },
    { title: 'Projects: Angular', lang: 'angular', count: 4, icon: 'fa-brands fa-angular' },
  ];

  ngAfterViewInit() {
    this.typed = new Typed(this.typedTarget.nativeElement, {
      strings: ['Web Developer', 'Frontend Developer', 'Angular Developer'],
      typeSpeed: 40,
      backSpeed: 40,
      backDelay: 2000,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    });
  }

  ngOnDestroy() { this.typed?.destroy(); }
}
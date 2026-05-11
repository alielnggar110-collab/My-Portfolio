import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProjectCardComponent } from '../../shared/project-card/project-card.component';
import { FadeInDirective } from '../../shared/directives/fade-in.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterLink, ProjectCardComponent, FadeInDirective],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
})
export class ProjectsComponent implements OnInit {
  activeFilter = 'all';
  filteredProjects: any[] = [];

  categories = [
    { key: 'cpp', label: 'C++' },
    { key: 'web', label: 'HTML/CSS/JS' },
    { key: 'angular', label: 'Angular' },
  ];

  allProjects = [
    {
      title: 'Student Management System',
      description:
        'Helps teachers assign tasks and track student submissions in one organized place.',
      image:
        'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=400&fit=crop&q=80',
      tags: ['C++', 'OOP'],
      link: '',
      category: 'cpp',
    },
    {
      title: 'Hospital Management System',
      description:
        'Helps medical staff manage patient records, appointments, and treatments efficiently.',
      image:
        'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=400&fit=crop&q=80',
      tags: ['C++', 'OOP'],
      link: '',
      category: 'cpp',
    },
    {
      title: 'Super Market Management System',
      description:
        'Helps store owners track inventory, manage sales, and streamline the checkout process.',
      image:
        'https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&h=400&fit=crop&q=80',
      tags: ['C++', 'OOP'],
      link: '',
      category: 'cpp',
    },
    {
      title: 'Hotel Management System',
      description:
        'Helps hotel staff manage room bookings, guest check-ins, and services seamlessly.',
      image:
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&h=400&fit=crop&q=80',
      tags: ['C++', 'OOP'],
      link: '',
      category: 'cpp',
    },
    {
      title: 'University Management System',
      description:
        'Helps admins manage course enrollments, student grades, and academic records.',
      image:
        'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&h=400&fit=crop&q=80',
      tags: ['C++', 'OOP'],
      link: '',
      category: 'cpp',
    },
    {
      title: 'Pharmacy Management System',
      description:
        'Helps pharmacists track medicine inventory, manage prescriptions, and handle sales.',
      image:
        'https://images.unsplash.com/photo-1576602976047-174e57a47881?w=600&h=400&fit=crop&q=80',
      tags: ['C++', 'OOP'],
      link: '',
      category: 'cpp',
    },
    {
      title: 'Airlines Reservation System',
      description:
        'Helps agents manage flight bookings, seat allocation, and passenger itineraries.',
      image:
        'https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=600&h=400&fit=crop&q=80',
      tags: ['C++', 'OOP'],
      link: '',
      category: 'cpp',
    },
    {
      title: 'Bank Exchange System',
      description:
        'Helps exchange officers handle currency conversions and track daily transactions.',
      image:
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&q=80',
      tags: ['C++', 'OOP'],
      link: '',
      category: 'cpp',
    },
    {
      title: 'Bank Mangment System',
      description: 'Complete bank management system',
      image:
        'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=600&h=400&fit=crop&q=80',
      tags: ['C++', 'OOP'],
      link: '',
      category: 'cpp',
    },
    {
      title: 'Calculator',
      description: 'A calculator that supports arithmetic operations.',
      image:
        'https://images.unsplash.com/photo-1586953208270-767889fa9b0e?w=600&h=400&fit=crop&q=80',
      tags: ['C++', 'Math'],
      link: '',
      category: 'cpp',
    },

    //html
    {
      title: 'Online Coach',
      description:
        'A professional landing page for an online fitness coach showcasing personal training services and meal plans, built with Bootstrap featuring a fully responsive layout and smooth animations.',
      image:
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop',
      tags: ['HTML', 'JS', 'Bootstrap'],
      link: '',
      category: 'web',
    },
    {
      title: 'Home furniture for sale',
      description:
        'A furniture store website featuring an interactive product gallery with filtering by category and price, designed with Tailwind CSS in a clean and modern style.',
      image:
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop',
      tags: ['HTML', 'JS', 'Tailwind', 'APIS'],
      link: '',
      category: 'web',
    },

    //Angular//
    {
      title: 'Dashboard',
      description: 'Dashboard in Angular with charts and JWT.',
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      tags: ['Angular', 'Tailwind', 'RxJS'],
      link: '',
      category: 'angular',
    },

    {
      title: 'E-Commerce',
      description: 'A store with a shopping cart and product filtering.',
      image:
        'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&h=400&fit=crop',
      tags: ['Angular', 'Tailwind', 'RxJS'],
      link: '',
      category: 'angular',
    },

    {
      title: 'Managing student assignments',
      description:
        'Helps teachers assign tasks and track student submissions in one organized place.',
      image:
        'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&h=400&fit=crop',
      tags: ['Angular', 'Tailwind', 'RxJS'],
      link: '',
      category: 'angular',
    },
    {
      title: 'DriveX - Car Rental Platform',
      description:
        'A modern web application for seamless car browsing, booking management, and secure payments with an intuitive, responsive user interface.',
      image:
        'https://images.unsplash.com/photo-1449965408869-ebd3fee46299?w=600&h=400&fit=crop',
      tags: ['Angular', 'Tailwind', 'RxJS'],
      link: '',
      category: 'angular',
    },
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const lang = this.route.snapshot.queryParamMap.get('lang');
    this.filter(lang || 'all');
  }

  filter(key: string) {
    this.activeFilter = key;
    this.filteredProjects =
      key === 'all'
        ? this.allProjects
        : this.allProjects.filter((p) => p.category === key);
  }
}

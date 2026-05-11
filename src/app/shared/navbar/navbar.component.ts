import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationEnd, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter, Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements OnInit, OnDestroy {
  navLinks = [
    { path: '', label: 'Home' },
    { path: 'about', label: 'About' },
    { path: 'skills', label: 'Skills' },
    { path: 'services', label: 'Services' },
    { path: 'projects', label: 'Projects' },
    { path: 'contact', label: 'Contact' },
  ];
  menuOpen = false;
  currentPath = '';
  private sub!: Subscription;

  constructor(private router: Router) {}

  ngOnInit() {
    this.sub = this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd)
    ).subscribe(e => {
      this.currentPath = e.urlAfterRedirects || e.url;
      this.menuOpen = false;
    });
  }

  ngOnDestroy() { this.sub?.unsubscribe(); }

  isActive(path: string): boolean {
    if (path === '') return this.currentPath === '' || this.currentPath === '/';
    return this.currentPath.startsWith('/' + path);
  }

  toggleMenu() { this.menuOpen = !this.menuOpen; }
}
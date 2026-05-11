import { Component } from '@angular/core';
import { RouterOutlet, Router, NavigationStart, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { NavbarComponent } from '../app/shared/navbar/navbar.component'
import { FooterComponent } from '../app/shared/footer/footer.component'
import { SpinnerComponent } from '../app/shared/spinner/spinner.component'
import { SpinnerService } from '../app/pages/service/spinner.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent, FooterComponent, SpinnerComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  constructor(public spinnerService: SpinnerService, private router: Router) {
    this.router.events.pipe(
      filter((e): e is NavigationStart => e instanceof NavigationStart)
    ).subscribe(() => this.spinnerService.show());

    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd)
    ).subscribe(() => {
      setTimeout(() => this.spinnerService.hide(), 400);
    });
  }
}
import { Component, inject, signal, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { filter, distinctUntilChanged, Subscription } from 'rxjs';
import { DataService } from '../../../core/services/data.service';
import { NavigationData, MenuItem } from '../../../core/models/navigation.model';
import { LangService } from '../../../core/services/lang.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  private dataService = inject(DataService);
  private router = inject(Router);
  lang = inject(LangService);

  navigationData = signal<NavigationData | null>(null);
  isMobileMenuOpen = signal(false);
  activeDropdown = signal<string | null>(null);
  isScrolled = signal(false);

  private langSub?: Subscription;

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 10);
  }

  ngOnInit() {
    this.loadNavData();

    this.langSub = this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      distinctUntilChanged((a: any, b: any) =>
        (a.urlAfterRedirects?.startsWith('/es') ?? false) === (b.urlAfterRedirects?.startsWith('/es') ?? false)
      )
    ).subscribe(() => this.loadNavData());
  }

  ngOnDestroy() {
    this.langSub?.unsubscribe();
  }

  private loadNavData() {
    this.dataService.getNavigationData().subscribe(data => {
      this.navigationData.set(data);
    });
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update(value => !value);
    if (!this.isMobileMenuOpen()) {
      this.activeDropdown.set(null);
    }
  }

  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
    this.activeDropdown.set(null);
  }

  toggleDropdown(itemId: string, event: Event) {
    event.preventDefault();
    event.stopPropagation();
    if (this.activeDropdown() === itemId) {
      this.activeDropdown.set(null);
    } else {
      this.activeDropdown.set(itemId);
    }
  }

  isDropdownOpen(itemId: string): boolean {
    return this.activeDropdown() === itemId;
  }

  navigateTo(route: string) {
    this.router.navigate([this.lang.route(route)]);
    this.closeMobileMenu();
  }

  onMouseEnter(item: MenuItem) {
    if (item.hasDropdown && window.innerWidth > 1024) {
      this.activeDropdown.set(item.id);
    }
  }

  onMouseLeave(item: MenuItem) {
    if (item.hasDropdown && window.innerWidth > 1024) {
      this.activeDropdown.set(null);
    }
  }
}

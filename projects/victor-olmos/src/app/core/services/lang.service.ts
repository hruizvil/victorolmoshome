import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class LangService {
  private router = inject(Router);

  get current(): 'en' | 'es' {
    return this.router.url.startsWith('/es') ? 'es' : 'en';
  }

  route(path: string): string {
    const base = this.current === 'es' ? '/es' : '';
    return path === '/' ? (base || '/') : `${base}${path}`;
  }
}

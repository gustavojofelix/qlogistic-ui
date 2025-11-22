import { Component, HostListener, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgIf, NgFor, UpperCasePipe } from '@angular/common';
import { TranslocoPipe } from '@jsverse/transloco'; // ✅
import { LanguageService } from '../../../core/i18n/language.service';
import { AuthStore } from '../../../core/services/auth.store';

@Component({
  selector: 'app-top-nav',
  standalone: true,
  imports: [RouterLink, NgIf, NgFor, TranslocoPipe, UpperCasePipe], // ✅
  templateUrl: './top-nav.html',
  styleUrls: ['./top-nav.css'],
})
export class TopNav {
  private router = inject(Router);
  auth = inject(AuthStore);
  lang = inject(LanguageService);

  menuOpen = false;
  theme = (localStorage.getItem('theme') || 'light') as 'light' | 'dark';

  constructor() {
    this.applyTheme(this.theme);
  }

  toggleTheme() {
    this.theme = this.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', this.theme);
    this.applyTheme(this.theme);
  }
  private applyTheme(t: 'light' | 'dark') {
    document.documentElement.classList.toggle('dark', t === 'dark');
  }

  logout() {
    this.auth.clear();
    this.router.navigate(['/login']);
  }

  @HostListener('document:click', ['$event'])
  onDocClick(ev: MouseEvent) {
    const el = ev.target as HTMLElement;
    if (!el.closest('.profile')) this.menuOpen = false;
  }

  onLangChange(evt: Event) {
    const value = (evt.target as HTMLSelectElement).value;
    this.lang.setLang(value);
  }
}

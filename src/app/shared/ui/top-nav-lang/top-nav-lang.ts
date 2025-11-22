// src/app/layout/top-nav-lang/top-nav-lang.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../../core/i18n/language.service';

@Component({
  selector: 'app-top-nav-lang',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './top-nav-lang.html',
  styleUrls: ['./top-nav-lang.css'],
})
export class TopNavLang {
  lang = inject(LanguageService);
  change(event: Event) {
    const target = event.target as HTMLSelectElement;
    const value = target.value;
    this.lang.setLang(value);
  }
}

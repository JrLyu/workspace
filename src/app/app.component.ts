import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  host: { '[class.dark]': 'dark' }
})
export class AppComponent {
  dark = false;
  private readonly themeKey = 'quarto-color-scheme';

  constructor() {
    try {
      this.dark = localStorage.getItem(this.themeKey) === 'alternate';
    } catch { /* Storage may be disabled. */ }
  }

  toggleTheme(): void {
    this.dark = !this.dark;
    try {
      localStorage.setItem(this.themeKey, this.dark ? 'alternate' : 'default');
    } catch { /* Keep the current theme for this visit. */ }
  }
}

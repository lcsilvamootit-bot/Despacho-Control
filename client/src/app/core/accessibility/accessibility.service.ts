import { Injectable, signal, effect, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AccountService } from 'app/core/auth/account.service';
import { ApplicationConfigService } from 'app/core/config/application-config.service';

@Injectable({ providedIn: 'root' })
export class AccessibilityService {
  private readonly STORAGE_KEY = 'user-accessibility-settings';
  private readonly http = inject(HttpClient);
  private readonly applicationConfigService = inject(ApplicationConfigService);
  private readonly accountService = inject(AccountService);

  isLargeFont = signal<boolean>(false);

  constructor() {
    const savedSetting = localStorage.getItem(this.STORAGE_KEY);
    if (savedSetting) {
      this.isLargeFont.set(savedSetting === 'true');
    }

    // Sincroniza com o estado do usuário logado
    effect(
      () => {
        const account = this.accountService.trackCurrentAccount()();
        if (account && account.largeFont !== undefined) {
          if (this.isLargeFont() !== account.largeFont) {
            this.isLargeFont.set(account.largeFont);
          }
        }
      },
      { allowSignalWrites: true },
    );

    effect(() => {
      const isLarge = this.isLargeFont();
      localStorage.setItem(this.STORAGE_KEY, String(isLarge));

      if (isLarge) {
        document.body.classList.add('accessibility-large-font');
      } else {
        document.body.classList.remove('accessibility-large-font');
      }
    });
  }

  toggleFontScaling(): void {
    const newValue = !this.isLargeFont();
    this.isLargeFont.set(newValue);

    // Se estiver logado, persiste no backend
    const account = this.accountService.trackCurrentAccount()();
    if (account) {
      this.http.post(this.applicationConfigService.getEndpointFor('api/account/accessibility'), { largeFont: newValue }).subscribe(() => {
        // Atualiza o estado local do account para manter consistência
        account.largeFont = newValue;
        this.accountService.authenticate(account);
      });
    }
  }
}

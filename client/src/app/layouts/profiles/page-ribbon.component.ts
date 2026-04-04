import { Component, Injector, OnInit, Signal, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { toSignal } from '@angular/core/rxjs-interop';

import SharedModule from 'app/shared/shared.module';
import { ProfileService } from './profile.service';

@Component({
  selector: 'jhi-page-ribbon',
  template: `
    @if (ribbonEnvSignal(); as ribbonEnv) {
      @if (ribbonEnv) {
        <div class="ribbon">
          <a href="" [jhiTranslate]="'global.ribbon.' + ribbonEnv">{{ { dev: 'Desenvolvimento' }[ribbonEnv] || ribbonEnv }}</a>
        </div>
      }
    }
  `,
  styleUrl: './page-ribbon.component.scss',
  imports: [SharedModule],
})
export default class PageRibbonComponent {
  private readonly profileService = inject(ProfileService);

  ribbonEnvSignal = toSignal(this.profileService.getProfileInfo().pipe(map(profileInfo => profileInfo.ribbonEnv)));
}

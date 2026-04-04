import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { IContato } from '../contato.model';

@Component({
  selector: 'jhi-contato-detail',
  templateUrl: './contato-detail.component.html',
  imports: [SharedModule, RouterModule],
})
export class ContatoDetailComponent {
  contato = input<IContato | null>(null);

  previousState(): void {
    window.history.back();
  }
}

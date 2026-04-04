import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { IRepresentante } from '../representante.model';

@Component({
  selector: 'jhi-representante-detail',
  templateUrl: './representante-detail.component.html',
  imports: [SharedModule, RouterModule],
})
export class RepresentanteDetailComponent {
  representante = input<IRepresentante | null>(null);

  previousState(): void {
    window.history.back();
  }
}

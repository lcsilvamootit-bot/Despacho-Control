import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { IDiretor } from '../diretor.model';

@Component({
  selector: 'jhi-diretor-detail',
  templateUrl: './diretor-detail.component.html',
  imports: [SharedModule, RouterModule],
})
export class DiretorDetailComponent {
  diretor = input<IDiretor | null>(null);

  previousState(): void {
    window.history.back();
  }
}

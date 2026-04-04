import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { IProdutoControlado } from '../produto-controlado.model';

@Component({
  selector: 'jhi-produto-controlado-detail',
  templateUrl: './produto-controlado-detail.component.html',
  imports: [SharedModule, RouterModule],
})
export class ProdutoControladoDetailComponent {
  produtoControlado = input<IProdutoControlado | null>(null);

  previousState(): void {
    window.history.back();
  }
}

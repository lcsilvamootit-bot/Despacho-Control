import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { IProdutoControlado } from '../produto-controlado.model';
import { ProdutoControladoService } from '../service/produto-controlado.service';

@Component({
  templateUrl: './produto-controlado-delete-dialog.component.html',
  imports: [SharedModule, FormsModule],
})
export class ProdutoControladoDeleteDialogComponent {
  produtoControlado?: IProdutoControlado;

  protected produtoControladoService = inject(ProdutoControladoService);
  protected activeModal = inject(NgbActiveModal);

  cancel(): void {
    this.activeModal.dismiss();
  }

  confirmDelete(id: string): void {
    this.produtoControladoService.delete(id).subscribe(() => {
      this.activeModal.close(ITEM_DELETED_EVENT);
    });
  }
}

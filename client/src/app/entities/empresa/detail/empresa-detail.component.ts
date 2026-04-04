import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { IEmpresa } from '../empresa.model';

@Component({
  selector: 'jhi-empresa-detail',
  templateUrl: './empresa-detail.component.html',
  imports: [SharedModule, RouterModule, FormatMediumDatetimePipe],
})
export class EmpresaDetailComponent {
  empresa = input<IEmpresa | null>(null);

  previousState(): void {
    window.history.back();
  }
}

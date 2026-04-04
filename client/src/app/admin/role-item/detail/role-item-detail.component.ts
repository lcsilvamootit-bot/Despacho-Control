import { Component, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { IRoleItem } from '../role-item.model';

@Component({
  selector: 'jhi-role-item-detail',
  templateUrl: './role-item-detail.component.html',
  imports: [SharedModule, RouterModule],
})
export class RoleItemDetailComponent {
  roleItem = input<IRoleItem | null>(null);

  previousState(): void {
    window.history.back();
  }
}

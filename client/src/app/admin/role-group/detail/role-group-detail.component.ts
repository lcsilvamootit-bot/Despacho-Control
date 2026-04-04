import { Component, OnInit, inject, input } from '@angular/core';
import { RouterModule } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';
import { IRoleGroup } from '../role-group.model';
import { IRoleItem } from 'app/admin/role-item/role-item.model';
import { RoleItemService } from 'app/admin/role-item/service/role-item.service';

@Component({
  selector: 'jhi-role-group-detail',
  templateUrl: './role-group-detail.component.html',
  imports: [SharedModule, RouterModule, NgbAccordionModule],
})
export class RoleGroupDetailComponent implements OnInit {
  roleGroup = input<IRoleGroup | null>(null);

  allRoleItems: IRoleItem[] = [];
  groupedRoleItems: any[] = [];
  availableActions: string[] = ['VIEW', 'SAVE', 'DELETE'];

  protected roleItemService = inject(RoleItemService);

  ngOnInit(): void {
    this.roleItemService.query({ size: 1000 }).subscribe(res => {
      this.allRoleItems = res.body ?? [];
      this.groupRoleItems();
    });
  }

  groupRoleItems(): void {
    const groups: any = {};
    this.allRoleItems.forEach(item => {
      const parts = (item.actionKey ?? '').split('_');
      if (parts.length >= 3) {
        const menu = parts[0];
        const tela = parts.slice(1, -1).join('_');
        const acao = parts[parts.length - 1];
        if (!groups[menu]) groups[menu] = { name: menu, telas: {} };
        if (!groups[menu].telas[tela]) groups[menu].telas[tela] = { name: tela, roles: {} };
        groups[menu].telas[tela].roles[acao] = item;
      }
    });
    this.groupedRoleItems = Object.values(groups).map((g: any) => ({
      ...g,
      telas: Object.values(g.telas),
    }));
  }

  isRoleSelected(roleItem: IRoleItem): boolean {
    const selectedRoles = this.roleGroup()?.roleItems ?? [];
    return selectedRoles.some((r: IRoleItem) => r.id === roleItem.id);
  }

  countSelectedInMenu(menu: any): number {
    const all = menu.telas.flatMap((t: any) => Object.values(t.roles) as IRoleItem[]);
    return all.filter((role: IRoleItem) => this.isRoleSelected(role)).length;
  }

  previousState(): void {
    window.history.back();
  }
}

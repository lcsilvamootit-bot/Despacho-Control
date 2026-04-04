import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';

import SharedModule from 'app/shared/shared.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';

import { IRoleGroup } from '../role-group.model';
import { RoleGroupService } from '../service/role-group.service';
import { RoleGroupFormGroup, RoleGroupFormService } from './role-group-form.service';
import { IRoleItem } from 'app/admin/role-item/role-item.model';
import { RoleItemService } from 'app/admin/role-item/service/role-item.service';

@Component({
  selector: 'jhi-role-group-update',
  templateUrl: './role-group-update.component.html',
  styleUrls: ['./role-group-update.component.scss'],
  imports: [SharedModule, FormsModule, ReactiveFormsModule, NgbAccordionModule],
})
export class RoleGroupUpdateComponent implements OnInit {
  isSaving = false;
  roleGroup: IRoleGroup | null = null;
  allRoleItems: IRoleItem[] = [];
  groupedRoleItems: any[] = [];
  availableActions: string[] = ['VIEW', 'SAVE', 'DELETE'];

  protected roleGroupService = inject(RoleGroupService);
  protected roleGroupFormService = inject(RoleGroupFormService);
  protected roleItemService = inject(RoleItemService);
  protected activatedRoute = inject(ActivatedRoute);

  editForm: RoleGroupFormGroup = this.roleGroupFormService.createRoleGroupFormGroup();

  ngOnInit(): void {
    this.activatedRoute.data.subscribe(({ roleGroup }) => {
      this.roleGroup = roleGroup;
      if (roleGroup) {
        this.updateForm(roleGroup);
      }
      this.loadAllRoleItems();
    });
  }

  loadAllRoleItems(): void {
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

        if (!groups[menu]) {
          groups[menu] = { name: menu, telas: {} };
        }
        if (!groups[menu].telas[tela]) {
          groups[menu].telas[tela] = { name: tela, roles: {} };
        }
        groups[menu].telas[tela].roles[acao] = item;
      }
    });

    this.groupedRoleItems = Object.values(groups).map((g: any) => ({
      ...g,
      telas: Object.values(g.telas),
    }));
  }

  // ── Seleção individual ───────────────────────────────────────────────────────

  isRoleSelected(roleItem: IRoleItem): boolean {
    const selectedRoles = this.editForm.get('roleItems')?.value ?? [];
    return selectedRoles.some((r: IRoleItem) => r.id === roleItem.id);
  }

  toggleRole(roleItem: IRoleItem): void {
    const currentRoles = [...(this.editForm.get('roleItems')?.value ?? [])];
    const index = currentRoles.findIndex((r: IRoleItem) => r.id === roleItem.id);
    if (index > -1) {
      currentRoles.splice(index, 1);
    } else {
      currentRoles.push(roleItem);
    }
    this.editForm.get('roleItems')?.setValue(currentRoles);
  }

  // ── Seleção em massa por menu (Selecionar Todos) ─────────────────────────────

  /** Retorna todos os IRoleItem de um menu (achatando todas as telas) */
  getAllRolesInMenu(menu: any): IRoleItem[] {
    return menu.telas.flatMap((tela: any) => Object.values(tela.roles) as IRoleItem[]);
  }

  /** Conta quantos itens do menu estão selecionados (para o badge do header) */
  countSelectedInMenu(menu: any): number {
    return this.getAllRolesInMenu(menu).filter(role => this.isRoleSelected(role)).length;
  }

  /** Verifica se TODOS os itens do menu estão selecionados */
  isAllMenuSelected(menu: any): boolean {
    const all = this.getAllRolesInMenu(menu);
    return all.length > 0 && all.every(role => this.isRoleSelected(role));
  }

  /** Verifica se ALGUNS (mas não todos) itens do menu estão selecionados */
  isMenuIndeterminate(menu: any): boolean {
    const all = this.getAllRolesInMenu(menu);
    const selectedCount = all.filter(role => this.isRoleSelected(role)).length;
    return selectedCount > 0 && selectedCount < all.length;
  }

  /** Seleciona ou desmarca todos os itens do menu de uma vez */
  toggleAllInMenu(menu: any, event: Event): void {
    event.stopPropagation(); // Não abrir/fechar o acordeão
    const all = this.getAllRolesInMenu(menu);
    const shouldSelectAll = !this.isAllMenuSelected(menu);
    const currentRoles = [...(this.editForm.get('roleItems')?.value ?? [])];

    if (shouldSelectAll) {
      all.forEach(role => {
        if (!currentRoles.some((r: IRoleItem) => r.id === role.id)) {
          currentRoles.push(role);
        }
      });
      this.editForm.get('roleItems')?.setValue(currentRoles);
    } else {
      const allIds = new Set(all.map(r => r.id));
      const filtered = currentRoles.filter((r: IRoleItem) => !allIds.has(r.id));
      this.editForm.get('roleItems')?.setValue(filtered);
    }
  }

  // ── Navegação e persistência ─────────────────────────────────────────────────

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving = true;
    const roleGroup = this.roleGroupFormService.getRoleGroup(this.editForm);
    if (roleGroup.id !== null) {
      this.subscribeToSaveResponse(this.roleGroupService.update(roleGroup));
    } else {
      this.subscribeToSaveResponse(this.roleGroupService.create(roleGroup));
    }
  }

  protected subscribeToSaveResponse(result: Observable<HttpResponse<IRoleGroup>>): void {
    result.pipe(finalize(() => this.onSaveFinalize())).subscribe({
      next: () => this.onSaveSuccess(),
      error: () => this.onSaveError(),
    });
  }

  protected onSaveSuccess(): void {
    this.previousState();
  }

  protected onSaveError(): void {
    // Api for inheritance.
  }

  protected onSaveFinalize(): void {
    this.isSaving = false;
  }

  protected updateForm(roleGroup: IRoleGroup): void {
    this.roleGroup = roleGroup;
    this.roleGroupFormService.resetForm(this.editForm, roleGroup);
  }
}

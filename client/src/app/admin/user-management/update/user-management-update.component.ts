import { Component, OnInit, inject, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';

import SharedModule from 'app/shared/shared.module';
import { LANGUAGES } from 'app/config/language.constants';
import { IUser } from '../user-management.model';
import { UserManagementService } from '../service/user-management.service';
import { IRoleGroup } from '../../role-group/role-group.model';
import { RoleGroupService } from '../../role-group/service/role-group.service';

const userTemplate = {} as IUser;

const newUser: IUser = {
  langKey: 'pt-br',
  activated: true,
} as IUser;

@Component({
  selector: 'jhi-user-mgmt-update',
  templateUrl: './user-management-update.component.html',
  styleUrls: ['./user-management-update.component.scss'],
  imports: [SharedModule, FormsModule, ReactiveFormsModule],
})
export default class UserManagementUpdateComponent implements OnInit {
  languages = LANGUAGES;
  roleGroups = signal<IRoleGroup[]>([]);
  isSaving = signal(false);

  editForm = new FormGroup({
    id: new FormControl(userTemplate.id),
    login: new FormControl(userTemplate.login, {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(1),
        Validators.maxLength(50),
        Validators.pattern('^[a-zA-Z0-9!$&*+=?^_`{|}~.-]+@[a-zA-Z0-9-]+(?:\\.[a-zA-Z0-9-]+)*$|^[_.@A-Za-z0-9-]+$'),
      ],
    }),
    firstName: new FormControl(userTemplate.firstName, { validators: [Validators.maxLength(50)] }),
    lastName: new FormControl(userTemplate.lastName, { validators: [Validators.maxLength(50)] }),
    email: new FormControl(userTemplate.email, {
      nonNullable: true,
      validators: [Validators.minLength(5), Validators.maxLength(254), Validators.email],
    }),
    activated: new FormControl(userTemplate.activated, { nonNullable: true }),
    langKey: new FormControl(userTemplate.langKey, { nonNullable: true }),
    roleGroups: new FormControl<IRoleGroup[]>(userTemplate.roleGroups ?? [], { nonNullable: true }),
    password: new FormControl('', { validators: [Validators.minLength(4), Validators.maxLength(50)] }),
  });

  get isCreation(): boolean {
    return !this.editForm.get('id')?.value;
  }

  private readonly userService = inject(UserManagementService);
  private readonly roleGroupService = inject(RoleGroupService);
  private readonly route = inject(ActivatedRoute);

  compareRoleGroup = (o1: IRoleGroup | null, o2: IRoleGroup | null): boolean => this.roleGroupService.compareRoleGroup(o1, o2);

  isRoleGroupSelected(roleGroup: IRoleGroup): boolean {
    const selected = this.editForm.get('roleGroups')?.value ?? [];
    return selected.some(rg => rg.id === roleGroup.id);
  }

  toggleRoleGroup(roleGroup: IRoleGroup): void {
    const current = [...(this.editForm.get('roleGroups')?.value ?? [])];
    const index = current.findIndex(rg => rg.id === roleGroup.id);
    if (index > -1) {
      current.splice(index, 1);
    } else {
      current.push(roleGroup);
    }
    this.editForm.get('roleGroups')?.setValue(current);
  }

  ngOnInit(): void {
    this.route.data.subscribe(({ user }) => {
      if (user) {
        this.editForm.reset(user as any);
      } else {
        this.editForm.reset(newUser as any);
      }
    });
    this.roleGroupService.query({ size: 1000 }).subscribe(res => {
      if (res.body) {
        this.roleGroups.set(res.body);
      }
    });
  }

  previousState(): void {
    window.history.back();
  }

  save(): void {
    this.isSaving.set(true);
    const formUser = this.editForm.getRawValue();
    const user = { ...formUser, roleGroups: formUser.roleGroups ?? [], authorities: [] } as IUser;

    if (user.id !== null) {
      this.userService.update(user).subscribe({
        next: () => this.onSaveSuccess(),
        error: () => this.onSaveError(),
      });
    } else {
      this.userService.create(user).subscribe({
        next: () => this.onSaveSuccess(),
        error: () => this.onSaveError(),
      });
    }
  }

  private onSaveSuccess(): void {
    this.isSaving.set(false);
    this.previousState();
  }

  private onSaveError(): void {
    this.isSaving.set(false);
  }
}

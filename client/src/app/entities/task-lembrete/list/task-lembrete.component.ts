import { Component, NgZone, OnInit, inject, signal } from '@angular/core';
import { HttpHeaders } from '@angular/common/http';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Observable, Subscription, tap } from 'rxjs';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { FormatMediumDatetimePipe } from 'app/shared/date';
import { ItemCountComponent } from 'app/shared/pagination';
import { FormsModule } from '@angular/forms';
import { ITEMS_PER_PAGE, TOTAL_COUNT_RESPONSE_HEADER } from 'app/config/pagination.constants';
import { ITEM_DELETED_EVENT } from 'app/config/navigation.constants';
import { ITaskLembrete } from '../task-lembrete.model';
import { EntityArrayResponseType, TaskLembreteService } from '../service/task-lembrete.service';
import { TaskLembreteDeleteDialogComponent } from '../delete/task-lembrete-delete-dialog.component';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'jhi-task-lembrete',
  templateUrl: './task-lembrete.component.html',
  imports: [RouterModule, FormsModule, SharedModule, FormatMediumDatetimePipe, ItemCountComponent],
})
export class TaskLembreteComponent implements OnInit {
  subscription: Subscription | null = null;
  taskLembretes = signal<ITaskLembrete[]>([]);
  isLoading = false;
  activeTab: 'received' | 'sent' = 'received';

  itemsPerPage = ITEMS_PER_PAGE;
  totalItems = 0;
  page = 1;

  public readonly router = inject(Router);
  protected readonly taskLembreteService = inject(TaskLembreteService);
  protected readonly activatedRoute = inject(ActivatedRoute);
  protected modalService = inject(NgbModal);
  protected ngZone = inject(NgZone);

  trackId = (item: ITaskLembrete): string => this.taskLembreteService.getTaskLembreteIdentifier(item);

  ngOnInit(): void {
    const tab = this.activatedRoute.snapshot.queryParamMap.get('filter');
    if (tab === 'sent') this.activeTab = 'sent';
    this.load();
  }

  switchTab(tab: 'received' | 'sent'): void {
    this.activeTab = tab;
    this.page = 1;
    this.load();
  }

  delete(taskLembrete: ITaskLembrete): void {
    const modalRef = this.modalService.open(TaskLembreteDeleteDialogComponent, { size: 'lg', backdrop: 'static' });
    modalRef.componentInstance.taskLembrete = taskLembrete;
    modalRef.closed.pipe(filter(reason => reason === ITEM_DELETED_EVENT), tap(() => this.load())).subscribe();
  }

  load(): void {
    this.queryBackend().subscribe({ next: (res: EntityArrayResponseType) => this.onResponseSuccess(res) });
  }

  navigateToPage(page: number): void {
    this.page = page;
    this.load();
  }

  protected onResponseSuccess(response: EntityArrayResponseType): void {
    this.totalItems = Number(response.headers.get(TOTAL_COUNT_RESPONSE_HEADER));
    this.taskLembretes.set(response.body ?? []);
  }

  protected queryBackend(): Observable<EntityArrayResponseType> {
    this.isLoading = true;
    return this.taskLembreteService
      .query({ page: this.page - 1, size: this.itemsPerPage, filter: this.activeTab })
      .pipe(tap(() => (this.isLoading = false)));
  }
}

import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Observable, combineLatest } from 'rxjs';
import { tap } from 'rxjs/operators';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import SharedModule from 'app/shared/shared.module';
import { SortByDirective, SortDirective, SortService, type SortState, sortStateSignal } from 'app/shared/sort';
import { FormsModule } from '@angular/forms';

import { IBillingHonoraria } from '../billing-honoraria.model';
import { BillingHonorariaService, EntityArrayResponseType } from '../service/billing-honoraria.service';
import { ASC, DESC, SORT, DEFAULT_SORT_DATA } from 'app/config/navigation.constants';

@Component({
  standalone: true,
  selector: 'jhi-billing-honoraria',
  templateUrl: './billing-honoraria.component.html',
  imports: [RouterModule, FormsModule, SharedModule, SortDirective, SortByDirective],
})
export class BillingHonorariaComponent implements OnInit {
  billingHonorarias = signal<IBillingHonoraria[]>([]);
  isLoading = false;

  sortState = sortStateSignal({});

  protected billingHonorariaService = inject(BillingHonorariaService);
  protected activatedRoute = inject(ActivatedRoute);
  protected router = inject(Router);
  protected sortService = inject(SortService);
  protected modalService = inject(NgbModal);

  trackId = (_index: number, item: IBillingHonoraria): string => this.billingHonorariaService.getBillingHonorariaIdentifier(item);

  ngOnInit(): void {
    combineLatest([this.activatedRoute.queryParamMap, this.activatedRoute.data])
      .pipe(
        tap(([params, data]) => this.fillComponentAttributeFromRoute(params, data)),
        tap(() => this.load()),
      )
      .subscribe();
  }

  delete(billingHonoraria: IBillingHonoraria): void {
    // Modal logic for delete would go here
  }

  load(): void {
    this.queryBackend().subscribe({
      next: (res: EntityArrayResponseType) => {
        this.onResponseSuccess(res);
      },
    });
  }

  navigateToWithComponentValues(event: SortState): void {
    this.handleNavigation(event);
  }

  protected fillComponentAttributeFromRoute(params: any, data: any): void {
    this.sortState.set(this.sortService.parseSortParam(params.get(SORT) ?? data[DEFAULT_SORT_DATA]));
  }

  protected onResponseSuccess(response: EntityArrayResponseType): void {
    this.billingHonorarias.set(this.fillComponentAttributesFromResponseHeader(response.body));
  }

  protected fillComponentAttributesFromResponseHeader(data: IBillingHonoraria[] | null): IBillingHonoraria[] {
    return data ?? [];
  }

  protected queryBackend(): Observable<EntityArrayResponseType> {
    this.isLoading = true;
    const queryObject: any = {
      sort: this.sortService.buildSortParam(this.sortState()),
    };
    return this.billingHonorariaService.query(queryObject).pipe(tap(() => (this.isLoading = false)));
  }

  protected handleNavigation(sortState: SortState): void {
    const queryParamsObj = {
      sort: this.sortService.buildSortParam(sortState),
    };

    this.router.navigate(['./'], {
      relativeTo: this.activatedRoute,
      queryParams: queryParamsObj,
    });
  }
}

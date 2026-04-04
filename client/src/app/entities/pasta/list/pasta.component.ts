import { Component, OnInit, inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';

import { IPasta } from '../pasta.model';
import { PastaService } from '../service/pasta.service';
import SharedModule from 'app/shared/shared.module';
import { SortDirective, SortByDirective, SortService, sortStateSignal } from 'app/shared/sort';
import { DurationPipe, FormatMediumDatetimePipe, FormatMediumDatePipe } from 'app/shared/date';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'jhi-pasta',
  templateUrl: './pasta.component.html',
  imports: [
    RouterModule,
    FormsModule,
    SharedModule,
    SortDirective,
    SortByDirective,
    DurationPipe,
    FormatMediumDatetimePipe,
    FormatMediumDatePipe,
  ],
})
export class PastaComponent implements OnInit {
  pastas?: IPasta[];
  isLoading = false;
  sortState = sortStateSignal({ predicate: 'id', order: 'asc' });

  protected pastaService = inject(PastaService);
  protected activatedRoute = inject(ActivatedRoute);
  protected router = inject(Router);
  protected modalService = inject(NgbModal);
  protected sortService = inject(SortService);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.isLoading = true;
    const queryObject = {
      sort: this.sortService.buildSortParam(this.sortState()),
    };
    this.pastaService.query(queryObject).subscribe({
      next: (res: HttpResponse<IPasta[]>) => {
        this.isLoading = false;
        this.pastas = res.body ?? [];
      },
      error: () => {
        this.isLoading = false;
      },
    });
  }

  navigateToWithComponentValues(event: any): void {
    this.load();
  }

  delete(pasta: IPasta): void {
    if (confirm(`Tem certeza que deseja excluir a pasta nº ${pasta.numero}?`)) {
      this.pastaService.delete(pasta.id).subscribe(() => {
        this.load();
      });
    }
  }

  trackId(_index: number, item: IPasta): string {
    return item.id;
  }
}

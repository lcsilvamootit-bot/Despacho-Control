import { inject } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { EMPTY, Observable, of } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

import { ITaskLembrete } from '../task-lembrete.model';
import { TaskLembreteService } from '../service/task-lembrete.service';

const taskLembreteResolve = (route: ActivatedRouteSnapshot): Observable<null | ITaskLembrete> => {
  const id = route.params.id;
  if (id) {
    return inject(TaskLembreteService)
      .find(id)
      .pipe(
        mergeMap((taskLembrete: HttpResponse<ITaskLembrete>) => {
          if (taskLembrete.body) {
            return of(taskLembrete.body);
          }
          inject(Router).navigate(['404']);
          return EMPTY;
        }),
      );
  }
  return of(null);
};

export default taskLembreteResolve;

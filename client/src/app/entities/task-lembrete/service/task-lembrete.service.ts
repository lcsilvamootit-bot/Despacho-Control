import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable, map } from 'rxjs';

import dayjs from 'dayjs/esm';

import { isPresent } from 'app/core/util/operators';
import { ApplicationConfigService } from 'app/core/config/application-config.service';
import { createRequestOption } from 'app/core/request/request-util';
import { ITaskLembrete, NewTaskLembrete } from '../task-lembrete.model';

export type PartialUpdateTaskLembrete = Partial<ITaskLembrete> & Pick<ITaskLembrete, 'id'>;

type RestOf<T extends ITaskLembrete | NewTaskLembrete> = Omit<T, 'dueDate' | 'repliedAt'> & {
  dueDate?: string | null;
  repliedAt?: string | null;
};

export type RestTaskLembrete = RestOf<ITaskLembrete>;
export type NewRestTaskLembrete = RestOf<NewTaskLembrete>;
export type EntityResponseType = HttpResponse<ITaskLembrete>;
export type EntityArrayResponseType = HttpResponse<ITaskLembrete[]>;

@Injectable({ providedIn: 'root' })
export class TaskLembreteService {
  protected readonly http = inject(HttpClient);
  protected readonly applicationConfigService = inject(ApplicationConfigService);

  protected resourceUrl = this.applicationConfigService.getEndpointFor('api/task-lembretes');

  create(taskLembrete: NewTaskLembrete): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(taskLembrete);
    return this.http
      .post<RestTaskLembrete>(this.resourceUrl, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  update(taskLembrete: ITaskLembrete): Observable<EntityResponseType> {
    const copy = this.convertDateFromClient(taskLembrete);
    return this.http
      .put<RestTaskLembrete>(`${this.resourceUrl}/${taskLembrete.id}`, copy, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  find(id: string): Observable<EntityResponseType> {
    return this.http
      .get<RestTaskLembrete>(`${this.resourceUrl}/${id}`, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  query(req?: any): Observable<EntityArrayResponseType> {
    const options = createRequestOption(req);
    return this.http
      .get<RestTaskLembrete[]>(this.resourceUrl, { params: options, observe: 'response' })
      .pipe(map(res => this.convertResponseArrayFromServer(res)));
  }

  delete(id: string): Observable<HttpResponse<{}>> {
    return this.http.delete(`${this.resourceUrl}/${id}`, { observe: 'response' });
  }

  getPendingCount(): Observable<{ count: number }> {
    return this.http.get<{ count: number }>(`${this.resourceUrl}/pending-count`);
  }

  reply(id: string, replyText: string): Observable<EntityResponseType> {
    return this.http
      .post<RestTaskLembrete>(`${this.resourceUrl}/${id}/reply`, { reply: replyText }, { observe: 'response' })
      .pipe(map(res => this.convertResponseFromServer(res)));
  }

  getTaskLembreteIdentifier(taskLembrete: Pick<ITaskLembrete, 'id'>): string {
    return taskLembrete.id;
  }

  compareTaskLembrete(o1: Pick<ITaskLembrete, 'id'> | null, o2: Pick<ITaskLembrete, 'id'> | null): boolean {
    return o1 && o2 ? this.getTaskLembreteIdentifier(o1) === this.getTaskLembreteIdentifier(o2) : o1 === o2;
  }

  addTaskLembreteToCollectionIfMissing<Type extends Pick<ITaskLembrete, 'id'>>(
    taskLembreteCollection: Type[],
    ...taskLembretesToCheck: (Type | null | undefined)[]
  ): Type[] {
    const taskLembretes: Type[] = taskLembretesToCheck.filter(isPresent);
    if (taskLembretes.length > 0) {
      const ids = taskLembreteCollection.map(i => this.getTaskLembreteIdentifier(i));
      const toAdd = taskLembretes.filter(i => {
        const id = this.getTaskLembreteIdentifier(i);
        if (ids.includes(id)) return false;
        ids.push(id);
        return true;
      });
      return [...toAdd, ...taskLembreteCollection];
    }
    return taskLembreteCollection;
  }

  protected convertDateFromClient<T extends ITaskLembrete | NewTaskLembrete | PartialUpdateTaskLembrete>(t: T): RestOf<T> {
    return {
      ...t,
      dueDate: t.dueDate?.toJSON() ?? null,
      repliedAt: (t as ITaskLembrete).repliedAt?.toJSON() ?? null,
    };
  }

  protected convertDateFromServer(rest: RestTaskLembrete): ITaskLembrete {
    return {
      ...rest,
      dueDate: rest.dueDate ? dayjs(rest.dueDate) : undefined,
      repliedAt: rest.repliedAt ? dayjs(rest.repliedAt) : undefined,
    };
  }

  protected convertResponseFromServer(res: HttpResponse<RestTaskLembrete>): HttpResponse<ITaskLembrete> {
    return res.clone({ body: res.body ? this.convertDateFromServer(res.body) : null });
  }

  protected convertResponseArrayFromServer(res: HttpResponse<RestTaskLembrete[]>): HttpResponse<ITaskLembrete[]> {
    return res.clone({ body: res.body ? res.body.map(i => this.convertDateFromServer(i)) : null });
  }
}

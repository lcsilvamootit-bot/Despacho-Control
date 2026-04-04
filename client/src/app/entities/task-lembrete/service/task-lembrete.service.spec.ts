import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { ITaskLembrete } from '../task-lembrete.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../task-lembrete.test-samples';

import { RestTaskLembrete, TaskLembreteService } from './task-lembrete.service';

const requireRestSample: RestTaskLembrete = {
  ...sampleWithRequiredData,
  dueDate: sampleWithRequiredData.dueDate?.toJSON(),
};

describe('TaskLembrete Service', () => {
  let service: TaskLembreteService;
  let httpMock: HttpTestingController;
  let expectedResult: ITaskLembrete | ITaskLembrete[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(TaskLembreteService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  describe('Service methods', () => {
    it('should find an element', () => {
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.find('9fec3727-3421-4967-b213-ba36557ca194').subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should create a TaskLembrete', () => {
      const taskLembrete = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(taskLembrete).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a TaskLembrete', () => {
      const taskLembrete = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(taskLembrete).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a TaskLembrete', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of TaskLembrete', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a TaskLembrete', () => {
      const expected = true;

      service.delete('9fec3727-3421-4967-b213-ba36557ca194').subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addTaskLembreteToCollectionIfMissing', () => {
      it('should add a TaskLembrete to an empty array', () => {
        const taskLembrete: ITaskLembrete = sampleWithRequiredData;
        expectedResult = service.addTaskLembreteToCollectionIfMissing([], taskLembrete);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(taskLembrete);
      });

      it('should not add a TaskLembrete to an array that contains it', () => {
        const taskLembrete: ITaskLembrete = sampleWithRequiredData;
        const taskLembreteCollection: ITaskLembrete[] = [
          {
            ...taskLembrete,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addTaskLembreteToCollectionIfMissing(taskLembreteCollection, taskLembrete);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a TaskLembrete to an array that doesn't contain it", () => {
        const taskLembrete: ITaskLembrete = sampleWithRequiredData;
        const taskLembreteCollection: ITaskLembrete[] = [sampleWithPartialData];
        expectedResult = service.addTaskLembreteToCollectionIfMissing(taskLembreteCollection, taskLembrete);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(taskLembrete);
      });

      it('should add only unique TaskLembrete to an array', () => {
        const taskLembreteArray: ITaskLembrete[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const taskLembreteCollection: ITaskLembrete[] = [sampleWithRequiredData];
        expectedResult = service.addTaskLembreteToCollectionIfMissing(taskLembreteCollection, ...taskLembreteArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const taskLembrete: ITaskLembrete = sampleWithRequiredData;
        const taskLembrete2: ITaskLembrete = sampleWithPartialData;
        expectedResult = service.addTaskLembreteToCollectionIfMissing([], taskLembrete, taskLembrete2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(taskLembrete);
        expect(expectedResult).toContain(taskLembrete2);
      });

      it('should accept null and undefined values', () => {
        const taskLembrete: ITaskLembrete = sampleWithRequiredData;
        expectedResult = service.addTaskLembreteToCollectionIfMissing([], null, taskLembrete, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(taskLembrete);
      });

      it('should return initial array if no TaskLembrete is added', () => {
        const taskLembreteCollection: ITaskLembrete[] = [sampleWithRequiredData];
        expectedResult = service.addTaskLembreteToCollectionIfMissing(taskLembreteCollection, undefined, null);
        expect(expectedResult).toEqual(taskLembreteCollection);
      });
    });

    describe('compareTaskLembrete', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareTaskLembrete(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: '9b905819-d40f-490f-9e46-7e3cd3386d7c' };
        const entity2 = null;

        const compareResult1 = service.compareTaskLembrete(entity1, entity2);
        const compareResult2 = service.compareTaskLembrete(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: '9b905819-d40f-490f-9e46-7e3cd3386d7c' };
        const entity2 = { id: 'f1ef88ad-bbc4-45d3-b5fc-0b382ecf615c' };

        const compareResult1 = service.compareTaskLembrete(entity1, entity2);
        const compareResult2 = service.compareTaskLembrete(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey matches', () => {
        const entity1 = { id: '9b905819-d40f-490f-9e46-7e3cd3386d7c' };
        const entity2 = { id: '9b905819-d40f-490f-9e46-7e3cd3386d7c' };

        const compareResult1 = service.compareTaskLembrete(entity1, entity2);
        const compareResult2 = service.compareTaskLembrete(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});

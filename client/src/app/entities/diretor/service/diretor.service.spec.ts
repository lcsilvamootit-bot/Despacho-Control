import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { IDiretor } from '../diretor.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../diretor.test-samples';

import { DiretorService } from './diretor.service';

const requireRestSample: IDiretor = {
  ...sampleWithRequiredData,
};

describe('Diretor Service', () => {
  let service: DiretorService;
  let httpMock: HttpTestingController;
  let expectedResult: IDiretor | IDiretor[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(DiretorService);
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

    it('should create a Diretor', () => {
      const diretor = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(diretor).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Diretor', () => {
      const diretor = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(diretor).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Diretor', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Diretor', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a Diretor', () => {
      const expected = true;

      service.delete('9fec3727-3421-4967-b213-ba36557ca194').subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addDiretorToCollectionIfMissing', () => {
      it('should add a Diretor to an empty array', () => {
        const diretor: IDiretor = sampleWithRequiredData;
        expectedResult = service.addDiretorToCollectionIfMissing([], diretor);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(diretor);
      });

      it('should not add a Diretor to an array that contains it', () => {
        const diretor: IDiretor = sampleWithRequiredData;
        const diretorCollection: IDiretor[] = [
          {
            ...diretor,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addDiretorToCollectionIfMissing(diretorCollection, diretor);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Diretor to an array that doesn't contain it", () => {
        const diretor: IDiretor = sampleWithRequiredData;
        const diretorCollection: IDiretor[] = [sampleWithPartialData];
        expectedResult = service.addDiretorToCollectionIfMissing(diretorCollection, diretor);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(diretor);
      });

      it('should add only unique Diretor to an array', () => {
        const diretorArray: IDiretor[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const diretorCollection: IDiretor[] = [sampleWithRequiredData];
        expectedResult = service.addDiretorToCollectionIfMissing(diretorCollection, ...diretorArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const diretor: IDiretor = sampleWithRequiredData;
        const diretor2: IDiretor = sampleWithPartialData;
        expectedResult = service.addDiretorToCollectionIfMissing([], diretor, diretor2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(diretor);
        expect(expectedResult).toContain(diretor2);
      });

      it('should accept null and undefined values', () => {
        const diretor: IDiretor = sampleWithRequiredData;
        expectedResult = service.addDiretorToCollectionIfMissing([], null, diretor, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(diretor);
      });

      it('should return initial array if no Diretor is added', () => {
        const diretorCollection: IDiretor[] = [sampleWithRequiredData];
        expectedResult = service.addDiretorToCollectionIfMissing(diretorCollection, undefined, null);
        expect(expectedResult).toEqual(diretorCollection);
      });
    });

    describe('compareDiretor', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareDiretor(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 'e1d58b29-076d-49a7-94d8-1f693093d8b0' };
        const entity2 = null;

        const compareResult1 = service.compareDiretor(entity1, entity2);
        const compareResult2 = service.compareDiretor(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 'e1d58b29-076d-49a7-94d8-1f693093d8b0' };
        const entity2 = { id: '63b47964-5ef0-4ee5-b44c-711fb0373ae3' };

        const compareResult1 = service.compareDiretor(entity1, entity2);
        const compareResult2 = service.compareDiretor(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey matches', () => {
        const entity1 = { id: 'e1d58b29-076d-49a7-94d8-1f693093d8b0' };
        const entity2 = { id: 'e1d58b29-076d-49a7-94d8-1f693093d8b0' };

        const compareResult1 = service.compareDiretor(entity1, entity2);
        const compareResult2 = service.compareDiretor(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});

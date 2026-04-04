import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { IRepresentante } from '../representante.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../representante.test-samples';

import { RepresentanteService } from './representante.service';

const requireRestSample: IRepresentante = {
  ...sampleWithRequiredData,
};

describe('Representante Service', () => {
  let service: RepresentanteService;
  let httpMock: HttpTestingController;
  let expectedResult: IRepresentante | IRepresentante[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(RepresentanteService);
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

    it('should create a Representante', () => {
      const representante = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(representante).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a Representante', () => {
      const representante = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(representante).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a Representante', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of Representante', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a Representante', () => {
      const expected = true;

      service.delete('9fec3727-3421-4967-b213-ba36557ca194').subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addRepresentanteToCollectionIfMissing', () => {
      it('should add a Representante to an empty array', () => {
        const representante: IRepresentante = sampleWithRequiredData;
        expectedResult = service.addRepresentanteToCollectionIfMissing([], representante);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(representante);
      });

      it('should not add a Representante to an array that contains it', () => {
        const representante: IRepresentante = sampleWithRequiredData;
        const representanteCollection: IRepresentante[] = [
          {
            ...representante,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addRepresentanteToCollectionIfMissing(representanteCollection, representante);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a Representante to an array that doesn't contain it", () => {
        const representante: IRepresentante = sampleWithRequiredData;
        const representanteCollection: IRepresentante[] = [sampleWithPartialData];
        expectedResult = service.addRepresentanteToCollectionIfMissing(representanteCollection, representante);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(representante);
      });

      it('should add only unique Representante to an array', () => {
        const representanteArray: IRepresentante[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const representanteCollection: IRepresentante[] = [sampleWithRequiredData];
        expectedResult = service.addRepresentanteToCollectionIfMissing(representanteCollection, ...representanteArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const representante: IRepresentante = sampleWithRequiredData;
        const representante2: IRepresentante = sampleWithPartialData;
        expectedResult = service.addRepresentanteToCollectionIfMissing([], representante, representante2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(representante);
        expect(expectedResult).toContain(representante2);
      });

      it('should accept null and undefined values', () => {
        const representante: IRepresentante = sampleWithRequiredData;
        expectedResult = service.addRepresentanteToCollectionIfMissing([], null, representante, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(representante);
      });

      it('should return initial array if no Representante is added', () => {
        const representanteCollection: IRepresentante[] = [sampleWithRequiredData];
        expectedResult = service.addRepresentanteToCollectionIfMissing(representanteCollection, undefined, null);
        expect(expectedResult).toEqual(representanteCollection);
      });
    });

    describe('compareRepresentante', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareRepresentante(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: '5a9f84a7-ea4d-4768-9894-8d8e48a3d30b' };
        const entity2 = null;

        const compareResult1 = service.compareRepresentante(entity1, entity2);
        const compareResult2 = service.compareRepresentante(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: '5a9f84a7-ea4d-4768-9894-8d8e48a3d30b' };
        const entity2 = { id: '18f2488f-6856-4127-a0b1-ef3e25b2aeac' };

        const compareResult1 = service.compareRepresentante(entity1, entity2);
        const compareResult2 = service.compareRepresentante(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey matches', () => {
        const entity1 = { id: '5a9f84a7-ea4d-4768-9894-8d8e48a3d30b' };
        const entity2 = { id: '5a9f84a7-ea4d-4768-9894-8d8e48a3d30b' };

        const compareResult1 = service.compareRepresentante(entity1, entity2);
        const compareResult2 = service.compareRepresentante(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});

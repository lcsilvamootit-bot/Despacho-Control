import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { IEmpresaProduto } from '../empresa-produto.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../empresa-produto.test-samples';

import { EmpresaProdutoService } from './empresa-produto.service';

const requireRestSample: IEmpresaProduto = {
  ...sampleWithRequiredData,
};

describe('EmpresaProduto Service', () => {
  let service: EmpresaProdutoService;
  let httpMock: HttpTestingController;
  let expectedResult: IEmpresaProduto | IEmpresaProduto[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(EmpresaProdutoService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  describe('Service methods', () => {
    it('should find an element', () => {
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.find(123).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should create a EmpresaProduto', () => {
      const empresaProduto = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(empresaProduto).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a EmpresaProduto', () => {
      const empresaProduto = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(empresaProduto).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a EmpresaProduto', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of EmpresaProduto', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a EmpresaProduto', () => {
      const expected = true;

      service.delete(123).subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addEmpresaProdutoToCollectionIfMissing', () => {
      it('should add a EmpresaProduto to an empty array', () => {
        const empresaProduto: IEmpresaProduto = sampleWithRequiredData;
        expectedResult = service.addEmpresaProdutoToCollectionIfMissing([], empresaProduto);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(empresaProduto);
      });

      it('should not add a EmpresaProduto to an array that contains it', () => {
        const empresaProduto: IEmpresaProduto = sampleWithRequiredData;
        const empresaProdutoCollection: IEmpresaProduto[] = [
          {
            ...empresaProduto,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addEmpresaProdutoToCollectionIfMissing(empresaProdutoCollection, empresaProduto);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a EmpresaProduto to an array that doesn't contain it", () => {
        const empresaProduto: IEmpresaProduto = sampleWithRequiredData;
        const empresaProdutoCollection: IEmpresaProduto[] = [sampleWithPartialData];
        expectedResult = service.addEmpresaProdutoToCollectionIfMissing(empresaProdutoCollection, empresaProduto);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(empresaProduto);
      });

      it('should add only unique EmpresaProduto to an array', () => {
        const empresaProdutoArray: IEmpresaProduto[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const empresaProdutoCollection: IEmpresaProduto[] = [sampleWithRequiredData];
        expectedResult = service.addEmpresaProdutoToCollectionIfMissing(empresaProdutoCollection, ...empresaProdutoArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const empresaProduto: IEmpresaProduto = sampleWithRequiredData;
        const empresaProduto2: IEmpresaProduto = sampleWithPartialData;
        expectedResult = service.addEmpresaProdutoToCollectionIfMissing([], empresaProduto, empresaProduto2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(empresaProduto);
        expect(expectedResult).toContain(empresaProduto2);
      });

      it('should accept null and undefined values', () => {
        const empresaProduto: IEmpresaProduto = sampleWithRequiredData;
        expectedResult = service.addEmpresaProdutoToCollectionIfMissing([], null, empresaProduto, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(empresaProduto);
      });

      it('should return initial array if no EmpresaProduto is added', () => {
        const empresaProdutoCollection: IEmpresaProduto[] = [sampleWithRequiredData];
        expectedResult = service.addEmpresaProdutoToCollectionIfMissing(empresaProdutoCollection, undefined, null);
        expect(expectedResult).toEqual(empresaProdutoCollection);
      });
    });

    describe('compareEmpresaProduto', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareEmpresaProduto(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 21307 };
        const entity2 = null;

        const compareResult1 = service.compareEmpresaProduto(entity1, entity2);
        const compareResult2 = service.compareEmpresaProduto(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 21307 };
        const entity2 = { id: 31731 };

        const compareResult1 = service.compareEmpresaProduto(entity1, entity2);
        const compareResult2 = service.compareEmpresaProduto(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey matches', () => {
        const entity1 = { id: 21307 };
        const entity2 = { id: 21307 };

        const compareResult1 = service.compareEmpresaProduto(entity1, entity2);
        const compareResult2 = service.compareEmpresaProduto(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});

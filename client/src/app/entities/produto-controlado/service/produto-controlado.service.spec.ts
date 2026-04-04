import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { IProdutoControlado } from '../produto-controlado.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../produto-controlado.test-samples';

import { ProdutoControladoService } from './produto-controlado.service';

const requireRestSample: IProdutoControlado = {
  ...sampleWithRequiredData,
};

describe('ProdutoControlado Service', () => {
  let service: ProdutoControladoService;
  let httpMock: HttpTestingController;
  let expectedResult: IProdutoControlado | IProdutoControlado[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(ProdutoControladoService);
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

    it('should create a ProdutoControlado', () => {
      const produtoControlado = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(produtoControlado).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a ProdutoControlado', () => {
      const produtoControlado = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(produtoControlado).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a ProdutoControlado', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of ProdutoControlado', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a ProdutoControlado', () => {
      const expected = true;

      service.delete('9fec3727-3421-4967-b213-ba36557ca194').subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addProdutoControladoToCollectionIfMissing', () => {
      it('should add a ProdutoControlado to an empty array', () => {
        const produtoControlado: IProdutoControlado = sampleWithRequiredData;
        expectedResult = service.addProdutoControladoToCollectionIfMissing([], produtoControlado);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(produtoControlado);
      });

      it('should not add a ProdutoControlado to an array that contains it', () => {
        const produtoControlado: IProdutoControlado = sampleWithRequiredData;
        const produtoControladoCollection: IProdutoControlado[] = [
          {
            ...produtoControlado,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addProdutoControladoToCollectionIfMissing(produtoControladoCollection, produtoControlado);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a ProdutoControlado to an array that doesn't contain it", () => {
        const produtoControlado: IProdutoControlado = sampleWithRequiredData;
        const produtoControladoCollection: IProdutoControlado[] = [sampleWithPartialData];
        expectedResult = service.addProdutoControladoToCollectionIfMissing(produtoControladoCollection, produtoControlado);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(produtoControlado);
      });

      it('should add only unique ProdutoControlado to an array', () => {
        const produtoControladoArray: IProdutoControlado[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const produtoControladoCollection: IProdutoControlado[] = [sampleWithRequiredData];
        expectedResult = service.addProdutoControladoToCollectionIfMissing(produtoControladoCollection, ...produtoControladoArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const produtoControlado: IProdutoControlado = sampleWithRequiredData;
        const produtoControlado2: IProdutoControlado = sampleWithPartialData;
        expectedResult = service.addProdutoControladoToCollectionIfMissing([], produtoControlado, produtoControlado2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(produtoControlado);
        expect(expectedResult).toContain(produtoControlado2);
      });

      it('should accept null and undefined values', () => {
        const produtoControlado: IProdutoControlado = sampleWithRequiredData;
        expectedResult = service.addProdutoControladoToCollectionIfMissing([], null, produtoControlado, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(produtoControlado);
      });

      it('should return initial array if no ProdutoControlado is added', () => {
        const produtoControladoCollection: IProdutoControlado[] = [sampleWithRequiredData];
        expectedResult = service.addProdutoControladoToCollectionIfMissing(produtoControladoCollection, undefined, null);
        expect(expectedResult).toEqual(produtoControladoCollection);
      });
    });

    describe('compareProdutoControlado', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareProdutoControlado(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: 'f8b83a1b-250e-455b-b52b-7b53056ffb81' };
        const entity2 = null;

        const compareResult1 = service.compareProdutoControlado(entity1, entity2);
        const compareResult2 = service.compareProdutoControlado(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: 'f8b83a1b-250e-455b-b52b-7b53056ffb81' };
        const entity2 = { id: '8414b1ce-f7f7-4a45-a5c7-2b19f5f495fa' };

        const compareResult1 = service.compareProdutoControlado(entity1, entity2);
        const compareResult2 = service.compareProdutoControlado(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey matches', () => {
        const entity1 = { id: 'f8b83a1b-250e-455b-b52b-7b53056ffb81' };
        const entity2 = { id: 'f8b83a1b-250e-455b-b52b-7b53056ffb81' };

        const compareResult1 = service.compareProdutoControlado(entity1, entity2);
        const compareResult2 = service.compareProdutoControlado(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});

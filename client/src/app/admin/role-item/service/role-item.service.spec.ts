import { TestBed } from '@angular/core/testing';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { IRoleItem } from '../role-item.model';
import { sampleWithFullData, sampleWithNewData, sampleWithPartialData, sampleWithRequiredData } from '../role-item.test-samples';

import { RoleItemService } from './role-item.service';

const requireRestSample: IRoleItem = {
  ...sampleWithRequiredData,
};

describe('RoleItem Service', () => {
  let service: RoleItemService;
  let httpMock: HttpTestingController;
  let expectedResult: IRoleItem | IRoleItem[] | boolean | null;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    expectedResult = null;
    service = TestBed.inject(RoleItemService);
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

    it('should create a RoleItem', () => {
      const roleItem = { ...sampleWithNewData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.create(roleItem).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'POST' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should update a RoleItem', () => {
      const roleItem = { ...sampleWithRequiredData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.update(roleItem).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PUT' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should partial update a RoleItem', () => {
      const patchObject = { ...sampleWithPartialData };
      const returnedFromService = { ...requireRestSample };
      const expected = { ...sampleWithRequiredData };

      service.partialUpdate(patchObject).subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'PATCH' });
      req.flush(returnedFromService);
      expect(expectedResult).toMatchObject(expected);
    });

    it('should return a list of RoleItem', () => {
      const returnedFromService = { ...requireRestSample };

      const expected = { ...sampleWithRequiredData };

      service.query().subscribe(resp => (expectedResult = resp.body));

      const req = httpMock.expectOne({ method: 'GET' });
      req.flush([returnedFromService]);
      httpMock.verify();
      expect(expectedResult).toMatchObject([expected]);
    });

    it('should delete a RoleItem', () => {
      const expected = true;

      service.delete('9fec3727-3421-4967-b213-ba36557ca194').subscribe(resp => (expectedResult = resp.ok));

      const req = httpMock.expectOne({ method: 'DELETE' });
      req.flush({ status: 200 });
      expect(expectedResult).toBe(expected);
    });

    describe('addRoleItemToCollectionIfMissing', () => {
      it('should add a RoleItem to an empty array', () => {
        const roleItem: IRoleItem = sampleWithRequiredData;
        expectedResult = service.addRoleItemToCollectionIfMissing([], roleItem);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(roleItem);
      });

      it('should not add a RoleItem to an array that contains it', () => {
        const roleItem: IRoleItem = sampleWithRequiredData;
        const roleItemCollection: IRoleItem[] = [
          {
            ...roleItem,
          },
          sampleWithPartialData,
        ];
        expectedResult = service.addRoleItemToCollectionIfMissing(roleItemCollection, roleItem);
        expect(expectedResult).toHaveLength(2);
      });

      it("should add a RoleItem to an array that doesn't contain it", () => {
        const roleItem: IRoleItem = sampleWithRequiredData;
        const roleItemCollection: IRoleItem[] = [sampleWithPartialData];
        expectedResult = service.addRoleItemToCollectionIfMissing(roleItemCollection, roleItem);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(roleItem);
      });

      it('should add only unique RoleItem to an array', () => {
        const roleItemArray: IRoleItem[] = [sampleWithRequiredData, sampleWithPartialData, sampleWithFullData];
        const roleItemCollection: IRoleItem[] = [sampleWithRequiredData];
        expectedResult = service.addRoleItemToCollectionIfMissing(roleItemCollection, ...roleItemArray);
        expect(expectedResult).toHaveLength(3);
      });

      it('should accept varargs', () => {
        const roleItem: IRoleItem = sampleWithRequiredData;
        const roleItem2: IRoleItem = sampleWithPartialData;
        expectedResult = service.addRoleItemToCollectionIfMissing([], roleItem, roleItem2);
        expect(expectedResult).toHaveLength(2);
        expect(expectedResult).toContain(roleItem);
        expect(expectedResult).toContain(roleItem2);
      });

      it('should accept null and undefined values', () => {
        const roleItem: IRoleItem = sampleWithRequiredData;
        expectedResult = service.addRoleItemToCollectionIfMissing([], null, roleItem, undefined);
        expect(expectedResult).toHaveLength(1);
        expect(expectedResult).toContain(roleItem);
      });

      it('should return initial array if no RoleItem is added', () => {
        const roleItemCollection: IRoleItem[] = [sampleWithRequiredData];
        expectedResult = service.addRoleItemToCollectionIfMissing(roleItemCollection, undefined, null);
        expect(expectedResult).toEqual(roleItemCollection);
      });
    });

    describe('compareRoleItem', () => {
      it('should return true if both entities are null', () => {
        const entity1 = null;
        const entity2 = null;

        const compareResult = service.compareRoleItem(entity1, entity2);

        expect(compareResult).toEqual(true);
      });

      it('should return false if one entity is null', () => {
        const entity1 = { id: '318f0db0-8fd6-4aa0-84b5-4b76a2fb1ee4' };
        const entity2 = null;

        const compareResult1 = service.compareRoleItem(entity1, entity2);
        const compareResult2 = service.compareRoleItem(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey differs', () => {
        const entity1 = { id: '318f0db0-8fd6-4aa0-84b5-4b76a2fb1ee4' };
        const entity2 = { id: 'e74bf42c-cca3-46d4-83e2-0a2a46fa7e99' };

        const compareResult1 = service.compareRoleItem(entity1, entity2);
        const compareResult2 = service.compareRoleItem(entity2, entity1);

        expect(compareResult1).toEqual(false);
        expect(compareResult2).toEqual(false);
      });

      it('should return false if primaryKey matches', () => {
        const entity1 = { id: '318f0db0-8fd6-4aa0-84b5-4b76a2fb1ee4' };
        const entity2 = { id: '318f0db0-8fd6-4aa0-84b5-4b76a2fb1ee4' };

        const compareResult1 = service.compareRoleItem(entity1, entity2);
        const compareResult2 = service.compareRoleItem(entity2, entity1);

        expect(compareResult1).toEqual(true);
        expect(compareResult2).toEqual(true);
      });
    });
  });

  afterEach(() => {
    httpMock.verify();
  });
});

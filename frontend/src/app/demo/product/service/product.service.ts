import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BEEAH_API } from 'src/app/theme/shared/constant/service-api.constant';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) { }

  getProductList(pageSize: number, pageNumber: any, searchTerm: string): Observable<any> {
    return this.http.get(environment.BASE_URL + BEEAH_API.GET_PRODUCT + pageSize + '&pageNumber=' + pageNumber + '&searchTerm=' + searchTerm)
  }

  addProduct(data: any) {
    return this.http.post(environment.BASE_URL + BEEAH_API.ADD_PRODUCT, data);
  }

  updateProduct(data: any, id: string) {
    return this.http.put(environment.BASE_URL + BEEAH_API.UPDATE_PRODUCT + id, data);
  }

  getProductById(id: string) {
    return this.http.get(environment.BASE_URL + BEEAH_API.GET_BY_ID_PRODUCT + id);
  }

  deleteProduct(id: string) {
    return this.http.delete(environment.BASE_URL + BEEAH_API.DELETE_PRODUCT + id);
  }
}

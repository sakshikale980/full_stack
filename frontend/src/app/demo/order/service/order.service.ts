import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BEEAH_API } from 'src/app/theme/shared/constant/service-api.constant';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(
    private http: HttpClient
  ) { }

  getOrderList(pageSize: number, pageNumber: any, searchTerm: string): Observable<any> {
    return this.http.get(environment.BASE_URL + BEEAH_API.GET_ORDER + pageSize + '&pageNumber=' + pageNumber + '&searchTerm=' + searchTerm)
  }

  addOrder(data: any) {
    return this.http.post(environment.BASE_URL + BEEAH_API.ADD_ORDER, data);
  }

  updateOrder(data: any, id: string) {
    return this.http.put(environment.BASE_URL + BEEAH_API.UPDATE_ORDER + id, data);
  }

  getOrderById(id: string) {
    return this.http.get(environment.BASE_URL + BEEAH_API.GET_BY_ID_ORDER + id);
  }

  deleteOrder(id: string) {
    return this.http.delete(environment.BASE_URL + BEEAH_API.DELETE_ORDER + id);
  }
}

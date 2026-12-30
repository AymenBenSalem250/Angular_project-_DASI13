import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Conference } from '../models/conference';

@Injectable({
  providedIn: 'root',
})
export class ConfServices {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/conferences';

  getList(): Observable<Conference[]> {
    return this.http.get<Conference[]>(this.url);
  }

  getById(id: number): Observable<Conference> {
    return this.http.get<Conference>(`${this.url}/${id}`);
    //return this.http.get<Conference>(`this.url+ "/" +id`)
  }
}

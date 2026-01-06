import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class HomeService {

  private baseUrl = 'http://localhost:8080/api/home';

  constructor(private http: HttpClient) {}

  getHomeData(userId: string) {
    return this.http.get(`${this.baseUrl}?userId=${userId}`);
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CustomerService {

  private apiUrl = 'http://localhost:8080/api/customers/register';

  constructor(private http: HttpClient) {}

  register(data: any) {
    return this.http.post(this.apiUrl, data);
  }
}

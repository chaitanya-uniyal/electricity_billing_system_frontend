import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class BillsService {

  private baseUrl = 'http://localhost:8080/api/bills';

  constructor(private http: HttpClient) {}

  getBills(userId: string) {
    return this.http.get<any[]>(`${this.baseUrl}?userId=${userId}`);
  }

  // ✅ Correct backend endpoint
  getBillSummary(billNumbers: string[]) {
    return this.http.post<any>(`${this.baseUrl}/summary`, billNumbers);
  }
}

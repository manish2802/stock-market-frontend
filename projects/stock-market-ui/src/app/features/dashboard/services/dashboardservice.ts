import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { DashboardData } from '../models/dashboard-data';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private apiUrl = '/api/dashboard';

  constructor(private http: HttpClient) {}

  getDashboard(): Observable<DashboardData> {
    return this.http.get<DashboardData>(this.apiUrl).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Failed to load dashboard data:', error);
        return throwError(() => error);
      })
    );
  }
}
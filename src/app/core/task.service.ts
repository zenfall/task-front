import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private api = 'http://localhost:8080/api/tasks';
  constructor(private http: HttpClient) {}

  getTasks(params: any): Observable<any> {
    let httpParams = new HttpParams();
    Object.keys(params).forEach(key => {
      if (params[key] !== null && params[key] !== '') {
        httpParams = httpParams.set(key, params[key]);
      }
    });
    return this.http.get(this.api, { params: httpParams });
  }

  createTask(task: any): Observable<any> {
    return this.http.post(this.api, task);
  }

  updateTask(id: number, task: any): Observable<any> {
    return this.http.put(`${this.api}/${id}`, task);
  }

  deleteTask(id: number): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }

  getStats(): Observable<any> {
    return this.http.get(`${this.api}/dashboard/stats`);
  }
}

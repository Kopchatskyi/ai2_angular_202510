import { Injectable } from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from './task';

@Injectable({
  providedIn: 'root',
})
export class TasksService {
  // URL API
  private apiUrl = 'http://localhost:52861/todos';

  constructor(private http: HttpClient) {}

  // pobierz liste zadan
  public index(params?: any): Observable<Task[]> {
    let httpParams = new HttpParams();

    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key] !== undefined && params[key] !== null) {
          httpParams = httpParams.set(key, params[key].toString());
        }
      });
    }

    //sort
    httpParams = httpParams.set('_sort', 'id');
    httpParams = httpParams.set('_order', 'desc');

    return this.http.get<Task[]>(this.apiUrl, { params: httpParams });
  }

  //add new task
  public post(task: Task): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, task);
  }

  // aktualizuj task
  public put(task: Task): Observable<Task> {
    const url = `${this.apiUrl}/${task.id}`;
    return this.http.put<Task>(url, task);
  }

  //delete task
  public delete(task: Task): Observable<any> {
    const url = `${this.apiUrl}/${task.id}`;
    return this.http.delete(url);
  }
}

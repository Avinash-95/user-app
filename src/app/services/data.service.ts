import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DataService {
  private http = inject(HttpClient);
  private url = 'https://microsoftedge.github.io/Demos/json-dummy-data/64KB.json';

  fetchData() {
    return this.http.get<any[]>(this.url);
  }
}

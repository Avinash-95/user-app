import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-table-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './table-view.html',
  styleUrl: './table-view.css'
})
export class TableView {
  data: any[] = [];
  headers: string[] = [];

  constructor(private dataService: DataService, private router: Router) {}

  ngOnInit(): void {
    this.dataService.fetchData().subscribe((res) => {
      this.data = res;
      this.headers = Object.keys(res[0]);
    });
  }

  onRowClick(row: any) {
    this.router.navigate(['/details'], { state: { row } });
  }

  onCellEdit(row: any, key: string, event: any) {
    row[key] = event.target.textContent;
  }
}

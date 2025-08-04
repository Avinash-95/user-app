import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Location } from '@angular/common';

@Component({
  selector: 'app-details-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './details-view.html',
  styleUrl: './details-view.css'
})
export class DetailsView {
  rowData: any;

  constructor(private location: Location) {
    const nav = this.location.getState() as any;
    this.rowData = nav.row;
  }

  objectKeys(obj: any): string[] {
    return Object.keys(obj);
  }
}

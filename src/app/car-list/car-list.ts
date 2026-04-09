import {Component, OnInit, ViewChild} from '@angular/core';
import {Car} from '../Shared/Module/car';
import {CurrencyPipe, NgFor, NgIf, UpperCasePipe} from "@angular/common";
import {CarListItems} from '../car-list-items/car-list-items';
import {CarService} from '../Services/car.service';
import {RouterLink} from "@angular/router";
import {BrandColorPipe} from '../pipes/brand-color-pipe';
import {HoverHighlight} from '../directives/hover-highlight';
import {ShowDetailsOnHoverDirective} from '../directives/show-details-on-hover';
import {
  MatCell,
  MatCellDef, MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef, MatHeaderRow,
  MatHeaderRowDef, MatRow,
  MatRowDef,
  MatTable, MatTableDataSource
} from '@angular/material/table';
import {MatPaginator} from '@angular/material/paginator';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [
    NgFor,
    CarListItems,
    RouterLink,
    NgIf,
    CurrencyPipe,
    UpperCasePipe,
    BrandColorPipe,
    HoverHighlight,
    ShowDetailsOnHoverDirective,
    MatTable,
    MatHeaderCellDef,
    MatCellDef,
    MatRowDef,
    MatHeaderRowDef,
    MatHeaderCell,
    MatColumnDef,
    MatCell,
    MatHeaderRow,
    MatRow,
    MatPaginator
  ],
  styleUrl: './car-list.css',
  templateUrl: './car-list.html'
})
export class CarList implements OnInit{
  displayedColumns:string[] = ['Year', 'ColorBrand', 'Model', 'Budget', 'AWD'];
  carList: Car[] = [];
  dataSource: MatTableDataSource<Car> = new MatTableDataSource(this.carList);
  error: string | null = null; //Var to hold an error message

  @ViewChild(MatPaginator) paginator: MatPaginator | null =null;

  constructor (private carService: CarService){
    //this constructor is primarily used for dependency injection
  }

  ngOnInit(){
    //This lifecycle hook is a good place to fetch and init our data
    this.carService.getCars().subscribe({
      next: (data: Car[]) =>{
        this.carList = data;
        this.error = null;
        this.dataSource.data = data; // Assign data to dataSource
        this.dataSource.paginator = this.paginator;
      },
      error:(err: any) => {
        this.error = 'Error fetching Cars';
        console.error("Error fetching Cars", err)
      },
      complete: () => console.log("Car data fetch complete!")
    });

  }

}

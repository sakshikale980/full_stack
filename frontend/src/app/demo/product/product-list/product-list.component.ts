import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { DataTableComponent } from
  'src/app/theme/shared/data-table/data-table/data-table.component';
import { DeleteComponent } from
  'src/app/theme/shared/delete/delete/delete.component';
import { SearchComponent } from
  'src/app/theme/shared/components/search/search.component';

import { ProductService } from '../service/product.service';
import {
  app_productBulkGridConfig,
  app_productTableConfig
} from '../model/product.grid.config.model';
import { product } from '../model/model';


@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, DataTableComponent, DeleteComponent, SearchComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {

  productList: product[] = [];
  searchTerm = '';
  isLoading = false;

  pageNumber = 1;
  pageSize = 10;
  count = 0;
  pages: number[] = [];
  totalPages: number = 0;

  showSuccessAlert = false;
  notificationMessage = '';

  tableConfig = app_productTableConfig;
  paginationConfig = app_productBulkGridConfig;

  constructor(
    private productService: ProductService,
    private router: Router,
    private modalService: NgbModal
  ) {}

  ngOnInit(): void {
    this.getProductList();
  }

 getProductList() {
  this.isLoading = true;
  this.productService
    .getProductList(this.pageSize, this.pageNumber, this.searchTerm)
    .subscribe({
      next: (res: any[]) => {
        this.productList = res;       
        this.count = res.length;      
      },
      error: () => {
        this.showNotification('Failed to load products');
      },
      complete: () => {
        this.isLoading = false;
      }
    });
}

  searchProduct(term: string) {
    this.searchTerm = term;
    this.pageNumber = 1;
    this.getProductList();
  }

  navigateToAddProduct() {
    this.router.navigate(['/product/add']);
  }

 navigateToEditProduct(event: any) {
  console.log('EDIT EVENT:', event); // 👈 IMPORTANT
  this.router.navigate(['/product/edit'], {
    queryParams: { id: event._id }
  });
}


  confirmDelete(product: product) {
    const modalRef = this.modalService.open(DeleteComponent);
    modalRef.componentInstance.message =
      'Are you sure you want to delete this product?';

    modalRef.componentInstance.confirmed.subscribe((result: boolean) => {
      if (result) {
        this.deleteProduct(product);
      }
    });
  }

  deleteProduct(product: product) {
    this.productService.deleteProduct(product._id).subscribe({
      next: () => {
        this.showNotification('Product deleted successfully');
        this.getProductList();
      },
      error: () => {
        this.showNotification('Failed to delete product');
      },
      complete: () => {
        this.modalService.dismissAll();
      }
    });
  }

  showNotification(message: string) {
    this.notificationMessage = message;
    this.showSuccessAlert = true;
    setTimeout(() => {
      this.showSuccessAlert = false;
    }, 3000);
  }
}

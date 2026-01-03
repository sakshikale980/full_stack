import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { OrderService } from '../service/order.service';
import { app_orderBulkGridConfig, app_orderTableConfig } from '../model/oreder.grid.config.model';
import { CommonModule } from '@angular/common';
import { DataTableComponent } from 'src/app/theme/shared/data-table/data-table/data-table.component';
import { DeleteComponent } from 'src/app/theme/shared/delete/delete/delete.component';
import { SearchComponent } from 'src/app/theme/shared/components/search/search.component';
import { Order } from '../model/model';


@Component({
  selector: 'app-order-list',
    standalone: true,
    imports: [CommonModule, DataTableComponent, DeleteComponent, SearchComponent],
  templateUrl: './order-list.component.html',
  styleUrls: ['./order-list.component.scss']
})
export class OrderListComponent implements OnInit {

  orderList: Order[] = [];
  searchTerm = '';
  isLoading = false;

  pageNumber = 1;
  pageSize = 10;
  count = 0;
  pages: number[] = [];
  totalPages: number = 0;

  showSuccessAlert = false;
  notificationMessage = '';


  tableConfig = app_orderTableConfig;
  paginationConfig = app_orderBulkGridConfig;

  @ViewChild('alertContainer') alertcontainer!: ElementRef;

  constructor(
    private orderService: OrderService,
    private router: Router,
    private modalService: NgbModal
  ) {}

  ngOnInit(): void {
    this.getOrders();
  }

  getOrders() {
    this.isLoading = true;
    this.orderService.getOrderList(this.pageSize, this.pageNumber, this.searchTerm).subscribe({
      next: (res) => {
        this.orderList = res.rows || res;
      },
      complete: () => this.isLoading = false
    });
  }

  navigateToAddOrder() {
    this.router.navigate(['/order/add']);
  }

  navigateToEditOrder(event: any) {
    this.router.navigate(['/order/edit'], {
      queryParams: { id: event._id }
    });
  }
  
    confirmDelete(order: Order) {
      const modalRef = this.modalService.open(DeleteComponent);
      modalRef.componentInstance.message =
        'Are you sure you want to delete this order?';

      modalRef.componentInstance.confirmed.subscribe((result: boolean) => {
        if (result) {
          this.deleteOrder(order);
        }
      });
    }

    deleteOrder(order: Order) {
      this.orderService.deleteOrder(order._id).subscribe({
        next: () => {
          this.showNotification('Order deleted successfully');
          this.getOrders();
        },
        error: () => {
          this.showNotification('Failed to delete order');
        },
        complete: () => {
          this.modalService.dismissAll();
        }
      });
    }
    searchProduct(term: string) {
    this.searchTerm = term;
    this.pageNumber = 1;
    this.getOrders();
  }

  showNotification(message: string) {
    this.notificationMessage = message;
    this.showSuccessAlert = true;
    setTimeout(() => this.showSuccessAlert = false, 3000);
  }
}

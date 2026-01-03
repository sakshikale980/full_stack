import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService } from '../service/order.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-order',
  standalone: true,
    imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './add-order.component.html',
  styleUrls: ['./add-order.component.scss']
})
export class AddOrderComponent implements OnInit {

  orderForm!: FormGroup;
  submitted = false;
  loading = false;
  isEditMode = false;
  id: string | null = null;

  showSuccessAlert = false;
  notificationMessage = '';

  @ViewChild('alertContainer') alertcontainer!: ElementRef;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.initializeForm();

    this.route.queryParams.subscribe(params => {
      this.id = params['id'];
      if (this.id) {
        this.isEditMode = true;
        this.getOrderById(this.id);
      }
    });
  }

  initializeForm() {
    this.orderForm = this.fb.group({
      userId: new FormControl('', [Validators.required]),
      productIds: new FormControl('', [Validators.required]),
      totalAmount: new FormControl('', [Validators.required])
    });
  }

  get fc() {
    return this.orderForm.controls;
  }

  onSubmit() {
    this.submitted = true;
    this.loading = true;

    if (this.orderForm.invalid) {
      this.loading = false;
      return;
    }

    const payload = {
      ...this.orderForm.value,
      productIds: this.orderForm.value.productIds
        .split(',')
        .map((id: string) => id.trim())
    };

    if (!this.isEditMode) {
      // ➕ ADD ORDER
      this.orderService.addOrder(payload).subscribe({
        next: () => {
          this.loading = false;
          this.showNotification({ success: true, message: 'Order added successfully!' });
        },
        error: (error) => {
          this.loading = false;
          this.showNotification({
            success: false,
            message: error?.error?.message || 'Failed to add order'
          });
        }
      });
    } else {
      // ✏️ UPDATE ORDER
      this.orderService.updateOrder(payload, this.id!).subscribe({
        next: () => {
          this.loading = false;
          this.showNotification({ success: true, message: 'Order updated successfully!' });
        },
        error: (error) => {
          this.loading = false;
          this.showNotification({
            success: false,
            message: error?.error?.message || 'Failed to update order'
          });
        }
      });
    }
  }

  getOrderById(id: string) {
    this.orderService.getOrderById(id).subscribe({
      next: (res: any) => {
        const order = res.data || res;
        this.orderForm.patchValue({
          userId: order.userId,
          productIds: order.productIds.join(', '),
          totalAmount: order.totalAmount
        });
      },
      error: () => {
        this.showNotification({
          success: false,
          message: 'Failed to load order details'
        });
      }
    });
  }

  showNotification(res: any) {
    this.showSuccessAlert = true;

    setTimeout(() => {
      const alertContainer = this.alertcontainer.nativeElement;
      alertContainer.classList.remove('alert-success', 'alert-danger');

      if (res?.success === false) {
        this.notificationMessage = res.message;
        alertContainer.classList.add('alert-danger');
      } else {
        this.notificationMessage = res.message;
        alertContainer.classList.add('alert-success');
      }

      setTimeout(() => {
        this.showSuccessAlert = false;
        alertContainer.classList.remove('alert-success', 'alert-danger');

        if (res?.success) {
          this.router.navigate(['/order']);
        }
      }, 3000);
    }, 0);
  }

  navigateBack() {
    this.router.navigate(['/order']);
  }
}

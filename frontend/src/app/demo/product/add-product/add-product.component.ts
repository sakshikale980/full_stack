import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../service/product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.scss'
})
export class AddProductComponent implements OnInit {

  productForm!: FormGroup;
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
    private productService: ProductService
  ) {
    this.id = this.route.snapshot.paramMap.get('id');
  }

 ngOnInit(): void {
  this.initializeForm();

  this.route.queryParams.subscribe(params => {
    this.id = params['id'];
    if (this.id) {
      this.isEditMode = true;
      this.getProductById(this.id);
    }
  });
}

  initializeForm() {
    this.productForm = this.fb.group({
      name: new FormControl('', [Validators.required]),
      price: new FormControl('', [Validators.required]),
      description: new FormControl('')
    });
  }

  get fc() {
    return this.productForm.controls;
  }

  onSubmit() {
    this.submitted = true;
    this.loading = true;

    if (this.productForm.invalid) {
      this.loading = false;
      return;
    }

    const payload = this.productForm.value;

    if (!this.isEditMode) {
      // ➕ Add Product
      this.productService.addProduct(payload).subscribe({
        next: (res: any) => {
          this.loading = false;
          this.showNotification({ success: true, message: 'Product added successfully!' });
        },
        error: (error) => {
          this.loading = false;
          this.showNotification({
            success: false,
            message: error?.error?.message || 'Failed to add product'
          });
        }
      });
    } else {
      // ✏️ Update Product
      this.productService.updateProduct(payload, this.id!).subscribe({
        next: (res: any) => {
          this.loading = false;
          this.showNotification({ success: true, message: 'Product updated successfully!' });
        },
        error: (error) => {
          this.loading = false;
          this.showNotification({
            success: false,
            message: error?.error?.message || 'Failed to update product'
          });
        }
      });
    }
  }

  getProductById(id: string) {
    this.productService.getProductById(id).subscribe({
      next: (res: any) => {
        this.productForm.patchValue({
          name: res.name,
          price: res.price,
          description: res.description
        });
      },
      error: () => {
        this.showNotification({ success: false, message: 'Failed to load product details' });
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
          this.router.navigate(['/product']);
        }
      }, 3000);
    }, 0);
  }

  navigateBack() {
    this.router.navigate(['/product']);
  }
}


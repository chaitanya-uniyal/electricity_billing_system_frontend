import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BillsService } from '../../services/bills.service';

@Component({
  selector: 'app-bills',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './bills.component.html',
  styleUrls: ['./bills.component.css']
})
export class BillsComponent implements OnInit {

  bills: any[] = [];
  selectedBills: any[] = [];
  totalAmount = 0;
  errorMessage = '';
  userId = '';

  constructor(
    private billsService: BillsService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.userId = params['userId'];
      if (this.userId) {
        this.billsService.getBills(this.userId).subscribe(data => {
          // Add UI-only fields
          this.bills = data.map(b => ({
            ...b,
            selected: false,
            payableAmount: b.dueAmount
          }));
        });
      }
    });
  }

  toggleSelection(bill: any) {
    bill.selected = !bill.selected;
    this.calculateTotal();
  }

  calculateTotal() {
    this.totalAmount = this.bills
      .filter(b => b.selected)
      .reduce((sum, b) => sum + Number(b.payableAmount || 0), 0);
  }

  proceedToPay() {
  this.errorMessage = '';

  const selectedBillNumbers = this.bills
    .filter(b => b.selected)
    .map(b => b.billNumber);

  if (selectedBillNumbers.length === 0) {
    this.errorMessage = 'Please select at least one bill.';
    return;
  }

  // ✅ Call REAL backend summary API
  this.billsService.getBillSummary(selectedBillNumbers)
    .subscribe({
      next: (response) => {
        // response = { selectedBills, totalAmount, paymentMethods }
        this.router.navigate(['/payment'], {
          state: response
        });
      },
      error: (err) => {
        // Backend throws exception if all bills are paid
        this.errorMessage = err.error?.message || 'No valid bills are selected';
      }
    });
}

}

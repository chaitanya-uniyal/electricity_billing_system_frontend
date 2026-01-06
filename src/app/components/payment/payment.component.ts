import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {

  selectedBills: any[] = [];
  totalAmount = 0;
  paymentMethods: string[] = [];
  paymentMethod = '';
  errorMessage = '';

  constructor(private router: Router) {}

  ngOnInit() {
    const navigation = history.state;

    if (!navigation || !navigation.selectedBills) {
      this.errorMessage = 'Failed to load bill summary';
      return;
    }

    this.selectedBills = navigation.selectedBills;
    this.totalAmount = navigation.totalAmount;
    this.paymentMethods = navigation.paymentMethods;
  }

  proceedToPayment() {
    alert('Proceeding to payment...');
  }

  back() {
    this.router.navigate(['/bills']);
  }
}

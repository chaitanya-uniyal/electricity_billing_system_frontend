import { BillsComponent } from './components/bills/bills.component';
import { HomeComponent } from './components/home/home.component';
import { PaymentComponent } from './components/payment/payment.component';
import { RegisterComponent } from './components/register/register.component';

export const routes = [
  { path: '', component: RegisterComponent },
  { path: 'home', component: HomeComponent },
  { path: 'bills', component: BillsComponent },
  { path: 'payment', component: PaymentComponent }
];

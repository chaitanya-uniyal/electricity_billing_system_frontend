import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HomeService } from '../../services/home.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  homeData: any;

  constructor(
    private route: ActivatedRoute,
    private homeService: HomeService,
    private router: Router
  ) {}

  userId = '';
  

ngOnInit() {
  this.route.queryParams.subscribe(params => {
    this.userId = params['userId'];

    if (this.userId) {
      this.homeService.getHomeData(this.userId).subscribe(data => {
        this.homeData = data;
      });
    }
  });
}

viewBills() {
  this.router.navigate(['/bills'], {
    queryParams: { userId: this.userId }
  });
}


  logout() {
    // Clear session later (JWT/localStorage)
    this.router.navigate(['/']);
  }

  
}

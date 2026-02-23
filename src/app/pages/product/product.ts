import { Component } from '@angular/core';
import { ApiService } from '../../api-service';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {

  product:any[]=[];

    constructor(private apiservice:ApiService){}

    ngOnInit(){
    this.apiservice.getProduct().subscribe((data: any)=>{
      this.product=data.products;
    });
  }


}

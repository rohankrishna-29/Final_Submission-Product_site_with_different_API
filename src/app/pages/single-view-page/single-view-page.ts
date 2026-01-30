import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../api-service';
import { NgClass } from "../../../../node_modules/@angular/common/types/_common_module-chunk";

@Component({
  selector: 'app-single-view-page',
  imports: [],
  templateUrl: './single-view-page.html',
  styleUrl: './single-view-page.css',
})
export class SingleViewPage {
  singleproduct:any;

  constructor(private route:ActivatedRoute, private apiservice:ApiService){}

  ngOnInit(){
    const productid = this.route.snapshot.paramMap.get('titleid');

    if(productid){
      this.apiservice.getSingleProduct(productid).subscribe((data)=>{
        this.singleproduct=data;
        //console.log(data);
      });
    }
  }
}

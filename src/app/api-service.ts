import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private http:HttpClient) {}

  
  getProduct(){
    return this.http.get("https://fakestoreapi.com/products")
  }

  getSingleProduct(id:string){
    return this.http.get(`https://fakestoreapi.com/products/${id}`)
  }  
}

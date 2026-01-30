import { Routes } from '@angular/router';
import { Product } from './pages/product/product';
import { Home } from './pages/home/home';
import { SingleViewPage } from './pages/single-view-page/single-view-page';


export const routes: Routes = [
    {path:"", component:Home, pathMatch:'full'},
    {path:"products", component:Product},
    {path: 'singleview-page/:titleid', component:SingleViewPage}
];

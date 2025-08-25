import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InterpoltaionComponent } from './interpoltaion/interpoltaion.component';

const routes: Routes = [
  { path: 'interpolation', component: InterpoltaionComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

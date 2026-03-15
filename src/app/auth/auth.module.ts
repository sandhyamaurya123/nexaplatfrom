import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { RouterModule } from "@angular/router";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";

import { AuthRoutes } from "./auth.routes";



import { LoginComponent } from "./login/login.component"; 


import { NzButtonModule } from "ng-zorro-antd/button";
import { NzNotificationModule } from "ng-zorro-antd/notification";
import { NzIconModule } from "ng-zorro-antd/icon";
import { NzQRCodeModule } from "ng-zorro-antd/qr-code";
import { NzDividerModule } from "ng-zorro-antd/divider";

@NgModule({
  declarations: [
  
    LoginComponent, // optional
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,

    RouterModule.forChild(AuthRoutes),

    NzButtonModule,
    NzNotificationModule,
    NzIconModule,
    NzQRCodeModule,
    NzDividerModule
  ]
})
export class AuthModule { }

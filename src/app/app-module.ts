import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import {Navbar} from './components/shared/navbar/navbar';
import {Footer} from './components/shared/footer/footer';
import {Home} from './components/home/home';
import { Auth } from './components/auth/auth';

@NgModule({
  declarations: [
    App,
    Navbar,
    Footer,
    Home,
    Auth
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }

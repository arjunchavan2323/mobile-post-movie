import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { PostDashbordComponent } from './shared/component/post-dashbord/post-dashbord.component';
import { PostCardComponent } from './shared/component/post-card/post-card.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatCardModule} from '@angular/material/card';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { MovieDashbordComponent } from './shared/component/movie-dashbord/movie-dashbord.component';
import { MobileDashbordComponent } from './shared/component/mobile-dashbord/mobile-dashbord.component';
import { MobileCardComponent } from './shared/component/mobile-card/mobile-card.component';
import { MovieCardComponent } from './shared/component/movie-card/movie-card.component';


@NgModule({
  declarations: [
    AppComponent,
    PostDashbordComponent,
    PostCardComponent,
    MovieDashbordComponent,
    MobileDashbordComponent,
    MobileCardComponent,
    MovieCardComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }

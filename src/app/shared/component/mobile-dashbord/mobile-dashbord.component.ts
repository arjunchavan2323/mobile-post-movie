import { Component, OnInit } from '@angular/core';
import { mobileProducts } from '../../const/mobile';
import { imobile } from '../../model/mobile';

@Component({
  selector: 'app-mobile-dashbord',
  templateUrl: './mobile-dashbord.component.html',
  styleUrls: ['./mobile-dashbord.component.scss']
})
export class MobileDashbordComponent implements OnInit {
movieArray:Array<imobile>=[]
  constructor() { }

  ngOnInit(): void {
    this.movieArray=mobileProducts
  }


}

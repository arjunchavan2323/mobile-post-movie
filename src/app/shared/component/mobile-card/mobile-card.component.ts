import { Component, Input, OnInit } from '@angular/core';
import { imobile } from '../../model/mobile';

@Component({
  selector: 'app-mobile-card',
  templateUrl: './mobile-card.component.html',
  styleUrls: ['./mobile-card.component.scss']
})
export class MobileCardComponent implements OnInit {
@Input()getmobile!:imobile
  constructor() { }

  ngOnInit(): void {
  }

}

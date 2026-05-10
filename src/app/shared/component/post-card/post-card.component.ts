import { Component, Input, OnInit } from '@angular/core';
import { ipost } from '../../model/model';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
@Input()getpost! : Array<ipost>
  constructor() { }

  ngOnInit(): void {
  }

}

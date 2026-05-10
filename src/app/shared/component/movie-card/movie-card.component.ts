import { Component, Input, OnInit } from '@angular/core';
import { imovie } from '../../model/movie';

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.scss']
})
export class MovieCardComponent implements OnInit {
@Input()getmovie !:imovie
  constructor() { }

  ngOnInit(): void {
  }

}

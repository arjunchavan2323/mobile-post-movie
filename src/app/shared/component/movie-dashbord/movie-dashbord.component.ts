import { Component, OnInit } from '@angular/core';
import { imobile } from '../../model/mobile';
import { mobileProducts } from '../../const/mobile';
import { imovie } from '../../model/movie';
import { movieArraydata } from '../../const/movie';

@Component({
  selector: 'app-movie-dashbord',
  templateUrl: './movie-dashbord.component.html',
  styleUrls: ['./movie-dashbord.component.scss']
})
export class MovieDashbordComponent implements OnInit {
  movieArray : Array<imovie>=[]
  constructor() { }

  ngOnInit(): void {
    this.movieArray=movieArraydata
  }

}

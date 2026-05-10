import { Component, OnInit } from '@angular/core';
import { ipost } from '../../model/model';
import { postsData } from '../../const/post';

@Component({
  selector: 'app-post-dashbord',
  templateUrl: './post-dashbord.component.html',
  styleUrls: ['./post-dashbord.component.scss']
})
export class PostDashbordComponent implements OnInit {
postArr :Array <ipost>=[]
  constructor() { }

  ngOnInit(): void {
    this.postArr=postsData
  }

}

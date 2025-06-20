import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryItem } from '../../interfaces/category-item';

@Component({
  selector: 'app-category-browse',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-browse.component.html',
  styleUrls: ['./category-browse.component.css']
})
export class CategoryBrowseComponent implements OnInit {
  @Input() categories: CategoryItem[] = []; 
  @Input() title: string = 'BROWSE BY DRESS STYLE'; 

  constructor() { }

  ngOnInit(): void {

    if (this.categories.length < 4) {
      console.warn('CategoryBrowseComponent is designed for at least 4 category items to match the visual layout.');
    }
  }
}
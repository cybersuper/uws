import { Component } from '@angular/core';

@Component({
  selector: 'app-hero', // This is how you'll use it in app.component.html
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css'], // Make sure this is .css if you chose CSS
  standalone: true // This marks the component as standalone
})
export class HeroComponent {
  // No specific logic needed for this static hero section right now
  constructor() { }
}
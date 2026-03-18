import { Component, signal } from '@angular/core';

interface Address {
  city: string;
  state: string;
  country: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('MyAngularApp2026');
  //string ,number,boolean,object,array,any
  name :string = "Manikandan Marimuthu"
  age : number = 42
  currentdate : Date = new Date();
  isIndian : boolean = true
  address : Address = {
    city : "Chennai",
    state : "Tamil Nadu",
    country : "India"
  }
  hobbies : string[] = ["Coding","Traveling","Cooking"]
}

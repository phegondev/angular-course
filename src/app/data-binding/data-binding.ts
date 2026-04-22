import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-data-binding",
  imports: [FormsModule],
  templateUrl: "./data-binding.html",
  styleUrl: "./data-binding.css",
})
export class DataBinding {

  // INTERPOLATION EXAMPLE
  title = "Data Binding";
  courseName = 'Angular 21';
  studentCount = 3500;



  // PROPERTTY BINDING EXAMPLE
  buttonText = 'Subit Form';
  isButtonDisabled = false;
  inputPlaceholder = 'John Doe';

  //PROPERTY BINDING IMAGE
  imagePath = './assets/butterfly.jpeg'
  imageUrl = 'https://picsum.photos/200'
  imageAlt = "A butterfly"


  //EVENT BINDING
  clickStaus = 'No Click yet'

  handleClick() {
    this.clickStaus = `Button Clicked at ${new Date().toLocaleTimeString()}`;
  }


  //TWO WAY DATA BINDING EXAMPLE
  username = '';
  userEmail = '';



  // SIMPLE COUNTER PORJECT
  counter = 0;

  increment() {
    this.counter++;
  }

  decrement() {

    this.counter--;
  }

  resetCounter() {
    this.counter = 0;
  }

}

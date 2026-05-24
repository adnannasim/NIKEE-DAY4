import { Component } from '@angular/core';
import { Corrosel } from "../corrosel/corrosel";
import { Accordian } from "../accordian/accordian";

@Component({
  selector: 'app-home',
  imports: [Corrosel, Accordian],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}

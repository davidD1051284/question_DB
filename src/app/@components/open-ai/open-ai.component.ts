import {MatTabsModule} from '@angular/material/tabs';
import { CommonModule } from '@angular/common';
import { AIService } from './../../@service/ai.service';
import { Component } from '@angular/core';
import { FormsModule, isFormArray } from "@angular/forms";
import { MatButtonModule } from '@angular/material/button';
import { RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
import {MatSelectModule} from '@angular/material/select';
import {MatFormFieldModule} from '@angular/material/form-field';

@Component({
  selector: 'app-open-ai',
  imports: [FormsModule, CommonModule, MatTabsModule, MatButtonModule, RouterLink, RouterLinkActive, RouterOutlet,MatFormFieldModule, MatSelectModule],
  templateUrl: './open-ai.component.html',
  styleUrl: './open-ai.component.scss'
})
export class OpenAiComponent {
  constructor(private openaiservice: AIService){}

  user_input = '';
  reply = '';

  send(){
    console.log(this.user_input)
    this.openaiservice.sendMessage(this.user_input).subscribe({
      next:(res) => {
        this.reply = res;
        console.log("return", res);
      }
    })
  }

  isselected = false;

  ng_bulin = true

  isTure = true;
  click_btn(){
    // this.isselected = !this.isselected;
    // this.ng_bulin = !this.ng_bulin;
    this.isTure = !this.isTure
  }

  getClassCss(){
    if(this.isTure){
      return 'select'
    }
    else{
      return ''
    }
  }

  links = [
    {label:'search', path:'01'}
  ];
  activeLink = this.links[0];

  selectObj: string = '';

  cities = [
    {id:1, name:'dog'},
    {id:2, name:'cat'},
    {id:3, name:'bee'},
  ]

  selectCity: string = '';

  selected = 'option2';

}


import { AddQuestionComponent } from './@question_naire/add-question/add-question.component';
import { MainComponent } from './@question_naire/main/main.component';
import { Component } from '@angular/core';
import { RwdComponent } from './@components/rwd/rwd.component';
import { Routes } from '@angular/router';
import { SearchComponent } from './@components/search/search.component';
import { OpenAiComponent } from './@components/open-ai/open-ai.component';
import { ChartComponent } from './@components/chart/chart.component';
import { AddSubQuestionComponent } from './@question_naire/add-sub-question/add-sub-question.component';
import { LoginComponent } from './@question_naire/login/login.component';
import { RevisePageComponent } from './@question_naire/revise-page/revise-page.component';

export const routes: Routes = [
  {path:'search',component:SearchComponent},
  {path:'ai', component:OpenAiComponent, children:[
    {path:'01', component:SearchComponent},
    // {path:'02'},
    // {path:'03'}
  ]},
  {path:'chart', component:ChartComponent},
  {path:'rwd', component:RwdComponent},

  {path:'login', component:LoginComponent},
  {path:'question_search', component:MainComponent},
  {path:'add', component:AddQuestionComponent},
  {path:'new', component:AddSubQuestionComponent},
  {path:'revise', component:RevisePageComponent}
];


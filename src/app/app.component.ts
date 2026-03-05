import { LoadingService } from './@service/loading.service';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,MatProgressSpinnerModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  constructor(private loadingService:LoadingService){}

  behaviorLoading:boolean = false;
  subjectLoading:boolean = false;

  ngOnInit(): void {
    let sub01 = this.loadingService._loading$.subscribe(value => {
      this.behaviorLoading = value
    });

    let sub02 = this.loadingService._loading2$.subscribe(value => {
      this.subjectLoading = value
    })
  }

  onClick(){
    this.loadingService.show();
    setTimeout(()=>{
      this.loadingService.hide();
    }, 3000);
  }
}

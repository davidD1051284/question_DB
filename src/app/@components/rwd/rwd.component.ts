import { Component } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatSidenavModule} from '@angular/material/sidenav';

@Component({
  selector: 'app-rwd',
  imports: [MatSidenavModule, MatButtonModule],
  templateUrl: './rwd.component.html',
  styleUrl: './rwd.component.scss'
})
export class RwdComponent {
  showFiller = false;
}

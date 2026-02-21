import { Component, inject, OnInit } from '@angular/core';
import { SppinerService } from './shared/services/sppiner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'studentCrudUsingSubject4';
  isLoading : boolean = false

  
 private _sppiner = inject(SppinerService)
  ngOnInit(): void {
    this._sppiner._sppinerObs.subscribe(data => {
      this.isLoading = data
    })
  }
}

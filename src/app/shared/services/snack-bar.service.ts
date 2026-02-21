import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackBarService {

  constructor(private _snackbar : MatSnackBar) { }

  openSnackbar(msg : string){
   this._snackbar.open(msg, 'Close', {
    horizontalPosition : 'left',
    verticalPosition:'bottom',
    duration : 3000
   })
  }
}

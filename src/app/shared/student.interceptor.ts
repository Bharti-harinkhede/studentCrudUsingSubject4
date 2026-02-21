import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { SppinerService } from './services/sppiner.service';

@Injectable()
export class StudentInterceptor implements HttpInterceptor {

  constructor(private _sppiner : SppinerService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
     this._sppiner.setSppinerStatus(true);
    let modified = request.clone({
      setHeaders : {
        Auth : 'Token From LS'
      }
    })
    return next.handle(modified)
    .pipe(
      finalize(() => {
        this._sppiner.setSppinerStatus(false)
      })
    )
  }
}

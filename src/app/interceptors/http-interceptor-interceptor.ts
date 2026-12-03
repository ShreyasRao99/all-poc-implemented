import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Toaster } from '../services/toaster';
import { catchError, delay, finalize, throwError } from 'rxjs';

export const spinnerInterceptor: HttpInterceptorFn = (req, next) => {
  const apiService = inject(ApiService);
  const count =  apiService.count;
  count.update(c=>c+1);
  return next(req).pipe(finalize(()=>count.update(c=>c-1)));
};

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const snackbar = inject(Toaster);
 
  return next(req).pipe(catchError((error: HttpErrorResponse) => {
    snackbar.showError("Sorry something went wrong!");
    return throwError(()=>error);
  }));
};

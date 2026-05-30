import { Injectable } from '@angular/core';
import { Router, CanLoad, UrlTree } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanLoad {
  constructor(private router: Router) {}

  canLoad(): Promise<boolean> | UrlTree | boolean {
    let can: boolean = true;
    return can || this.router.createUrlTree(['charactes']);
  }
}

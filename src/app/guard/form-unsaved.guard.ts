import { Injectable } from '@angular/core';
import { CanDeactivate } from '@angular/router';

// Components
import { ProtectedComponent } from '@protected/protected.component';

@Injectable({
  providedIn: 'root'
})
export class FormUnsavedGuard implements CanDeactivate<ProtectedComponent> {
  canDeactivate(component: ProtectedComponent): boolean {
    return component.isFormCompleted ? true : confirm('Estas seguro que deseas salir sin guardar los cambios');
  }
}

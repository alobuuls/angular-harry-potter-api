import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Modules
import { SharedModule } from '@sh/shared.module';

// Guards
import { FormUnsavedGuard } from '@guards/form-unsaved.guard';

// Components
import { ProtectedComponent } from '@protected/protected.component';

const routesProtected: Routes = [
  {
    path: '',
    component: ProtectedComponent,
    canDeactivate: [FormUnsavedGuard]
  }
];

@NgModule({
  declarations: [ProtectedComponent],
  imports: [SharedModule, RouterModule.forChild(routesProtected)]
})
export class ProtectedModule {}

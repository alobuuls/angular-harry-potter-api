import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Modules
import { SharedModule } from '@sh/shared.module';

// Components
import { CharactersComponent } from '@characters/characters.component';

const routesCharacters: Routes = [
  {
    path: '',
    component: CharactersComponent
  }
];

@NgModule({
  declarations: [CharactersComponent],
  imports: [SharedModule, RouterModule.forChild(routesCharacters)]
})
export class CharactersModule {}

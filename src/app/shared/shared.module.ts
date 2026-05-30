import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Pipes
import { GenderPipe } from '@sh-pipes/gender.pipe';
import { DoublePipe } from '@sh-pipes/double-letter.pipe';

const PIPES = [GenderPipe, DoublePipe];

@NgModule({
  declarations: [...PIPES],
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  exports: [CommonModule, FormsModule, ReactiveFormsModule, ...PIPES]
})
export class SharedModule {}

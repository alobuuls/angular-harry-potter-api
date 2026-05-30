import { Component, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

// Services
import { HpService } from '@services/hp.service';

// Interfaces
import { ICharacter } from '@interfaces/hp.api.interface';
import { IDataStructure } from '@interfaces/stucture-data-api.interface';

// Utils
import { initDataWithStatusHelper } from '@utils/init-with-status.helper';

@Component({
  selector: 'app-characters',
  templateUrl: './characters.component.html',
  styleUrls: ['./characters.component.css']
})
export class CharactersComponent implements OnInit {

  characters$!: Observable<IDataStructure<ICharacter[]>>;
  searchControl = new FormControl('black');

  constructor( private _hp: HpService ) { }

  ngOnInit(): void {
    this.getAllCharacters();

    this.searchControl.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged(),
    ).subscribe(val => {
      console.log('x', val);
      this.getAllPosts(val);
    });
  }

  getAllCharacters() {
    this.characters$ = initDataWithStatusHelper<ICharacter[]>(this._hp.getCharacters());
  }

  getAllPosts(searchTxt: string) {
    this._hp.getPhotoByTxt(searchTxt).subscribe(res => console.log(res));
  }

}

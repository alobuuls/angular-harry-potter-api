import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { distinctUntilChanged } from 'rxjs/operators';
import { environment } from '@env/environment';

// Interfaces
import { ICharacter } from '@interfaces/hp.api.interface';

@Injectable({
  providedIn: 'root',
})
export class HpService {
  private urlHp: string = environment.endpointBaseHp;
  private urlPhotos: string = environment.endpointBasePhotos;
  constructor(private http: HttpClient) {}

  getCharacters(): Observable<ICharacter[]> {
    return this.http.get<ICharacter[]>(`${this.urlHp}/characters`);
  }

  getPhotoByTxt(paramTxt: string): Observable<any> {
    const headers = new HttpHeaders({
      Authorization: environment.apiKeyUnsplash,
    });
    let params = new HttpParams();
    params = params.set('query', paramTxt);

    return this.http
      .get(this.urlPhotos, { headers, params })
      .pipe(distinctUntilChanged());
  }
}

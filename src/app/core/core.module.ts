import { NgModule, Optional, SkipSelf } from '@angular/core';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

// Interceptors
import { GlobalHeadersInterceptor } from '@interceptors/global-headers.interceptor';
import { AuthInterceptor } from '@interceptors/api-hp.interceptor';

// Components
import { MenuComponent } from '@core/menu/menu.component';

@NgModule({
  declarations: [MenuComponent],
  imports: [HttpClientModule, RouterModule],
  exports: [MenuComponent],
  providers: [
    {
      useClass: AuthInterceptor,
      multi: true,
      provide: HTTP_INTERCEPTORS
    },
    {
      useClass: GlobalHeadersInterceptor,
      multi: true,
      provide: HTTP_INTERCEPTORS
    },
  ]
})
export class CoreModule {

  // Evita que el módulo se importe más de una vez
  constructor(@Optional() @SkipSelf() parentModule: CoreModule) {
    if (parentModule) throw new Error('CoreModule ya está cargado. Importa solo en AppModule.')
  }

}

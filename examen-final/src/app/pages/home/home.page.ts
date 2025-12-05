import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  imports: [IonicModule, RouterModule],
  template: `
    <ion-content>
      <ion-card>
        <ion-card-content>
          <h1>Bienvenido al Home</h1>
          <ion-button routerLink="profile">Ir a perfil</ion-button>
          <ion-button routerLink="mis-datos">Mis datos</ion-button>
        </ion-card-content>
      </ion-card>
    </ion-content>
  `
})
export class HomePage {}

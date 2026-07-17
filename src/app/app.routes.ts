import { Routes } from '@angular/router';
import { PocetnaStrana } from './pocetna-strana/pocetna-strana.component';
import { AdminPrijava } from './admin-prijava/admin-prijava.component';
import { ZaboravljenaLozinka } from './zaboravljena-lozinka/zaboravljena-lozinka.component';
import { NovaLozinka } from './nova-lozinka/nova-lozinka.component';
import { Detalji } from './detalji/detalji.component';
import { Sportista } from './sportista/sportista.component';
import { Zaposleni } from './zaposleni/zaposleni.component';
import { AdminStrana } from './admin-strana/admin-strana.component';

export const routes: Routes = [
    {path: "", component: PocetnaStrana},
    {path: "admin-prijava-k87JX-P59fs", component: AdminPrijava},
    {path: "zaboravljena-lozinka", component: ZaboravljenaLozinka},
    {path: "nova-lozinka", component: NovaLozinka},
    {path: "detalji", component: Detalji},
    {path: "sportista", component: Sportista},
    {path: "zaposleni", component: Zaposleni},
    {path: "admin-xQ7v6-59hFs", component: AdminStrana}
];

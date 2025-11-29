import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'tareas',
    loadChildren: () =>
      import('./features/tareas/tareas.module').then((m) => m.TareasModule),
  },
  // Redirigir la raíz
  {
    path: '',
    redirectTo: 'tareas',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}

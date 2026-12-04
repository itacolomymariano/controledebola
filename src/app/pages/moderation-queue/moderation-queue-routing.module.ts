import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ModerationQueuePage } from './moderation-queue.page';

const routes: Routes = [{ path: '', component: ModerationQueuePage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ModerationQueuePageRoutingModule {}

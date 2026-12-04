import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { SharedModule } from '../../shared/shared.module';
import { ModerationQueuePageRoutingModule } from './moderation-queue-routing.module';
import { ModerationQueuePage } from './moderation-queue.page';

@NgModule({
  imports: [CommonModule, IonicModule, SharedModule, ModerationQueuePageRoutingModule],
  declarations: [ModerationQueuePage],
})
export class ModerationQueuePageModule {}

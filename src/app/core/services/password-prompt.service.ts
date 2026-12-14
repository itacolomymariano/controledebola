import { Injectable } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { PasswordPromptModalComponent } from '../../shared/components/password-prompt-modal/password-prompt-modal.component';

export interface PasswordPromptOptions {
  header: string;
  message: string;
  placeholder: string;
  cancelLabel: string;
  confirmLabel: string;
  /** Return true to close the dialog. False keeps it open (empty or rejected password). */
  onSubmit: (password: string) => Promise<boolean>;
}

@Injectable({ providedIn: 'root' })
export class PasswordPromptService {
  constructor(private readonly modalCtrl: ModalController) {}

  async ask(options: PasswordPromptOptions): Promise<void> {
    const modal = await this.modalCtrl.create({
      component: PasswordPromptModalComponent,
      componentProps: options,
      cssClass: 'password-prompt-modal',
      backdropDismiss: false,
      handle: false,
    });
    await modal.present();
    await modal.onDidDismiss();
  }
}

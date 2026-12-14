import { Component, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { I18nService } from '../../../core/services/i18n.service';

@Component({
  selector: 'app-password-prompt-modal',
  templateUrl: './password-prompt-modal.component.html',
  styleUrls: ['./password-prompt-modal.component.scss'],
  standalone: false,
})
export class PasswordPromptModalComponent {
  @Input() header = '';
  @Input() message = '';
  @Input() placeholder = '';
  @Input() cancelLabel = '';
  @Input() confirmLabel = '';
  @Input() onSubmit?: (password: string) => Promise<boolean>;

  password = '';
  showPassword = false;
  busy = false;

  constructor(
    private readonly modalCtrl: ModalController,
    private readonly i18n: I18nService
  ) {}

  eyeLabel(): string {
    return this.i18n.t(this.showPassword ? 'login.hidePassword' : 'login.showPassword');
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  async cancel(): Promise<void> {
    if (this.busy) return;
    await this.modalCtrl.dismiss(null, 'cancel');
  }

  async confirm(): Promise<void> {
    if (this.busy || !this.onSubmit) return;
    this.busy = true;
    try {
      const accepted = await this.onSubmit(this.password);
      if (accepted) {
        await this.modalCtrl.dismiss(null, 'confirm');
      }
    } finally {
      this.busy = false;
    }
  }
}

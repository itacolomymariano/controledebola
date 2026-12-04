import { ChangeDetectionStrategy, ChangeDetectorRef, Component } from '@angular/core';
import { AlertController, ToastController } from '@ionic/angular';
import { LocaleRefreshDirective } from '../../shared/directives/locale-refresh.directive';
import {
  ContentModerationService,
  OpenContentReport,
} from '../../core/services/content-moderation.service';
import { I18nService } from '../../core/services/i18n.service';
import { parseErrorMessage } from '../../core/utils/parse-error.util';

@Component({
  selector: 'app-moderation-queue',
  templateUrl: './moderation-queue.page.html',
  styleUrls: ['./moderation-queue.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [LocaleRefreshDirective],
  standalone: false,
})
export class ModerationQueuePage {
  reports: OpenContentReport[] = [];
  loading = true;
  forbidden = false;
  busyId = '';

  constructor(
    private readonly moderation: ContentModerationService,
    private readonly i18n: I18nService,
    private readonly alertCtrl: AlertController,
    private readonly toastCtrl: ToastController,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ionViewWillEnter(): void {
    void this.load();
  }

  postedWhen(report: OpenContentReport): string {
    if (!report.createdAt) return '';
    const date = new Date(report.createdAt);
    if (Number.isNaN(date.getTime())) return '';
    const pad = (value: number) => String(value).padStart(2, '0');
    return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  async remove(report: OpenContentReport): Promise<void> {
    const ok = await this.confirm('moderation.removeTitle', 'moderation.removeExplain');
    if (!ok) return;
    await this.run(report, () => this.moderation.removePhoto(report.reportId), 'moderation.removed');
  }

  async keep(report: OpenContentReport): Promise<void> {
    const ok = await this.confirm('moderation.keepTitle', 'moderation.keepExplain');
    if (!ok) return;
    await this.run(report, () => this.moderation.dismiss(report.reportId), 'moderation.kept');
  }

  async restrict(report: OpenContentReport): Promise<void> {
    const ok = await this.confirm('moderation.restrictTitle', 'moderation.restrictExplain');
    if (!ok) return;
    await this.run(report, () => this.moderation.restrictAuthor(report.reportId), 'moderation.restricted', false);
  }

  private async load(): Promise<void> {
    this.loading = true;
    this.forbidden = false;
    this.cdr.markForCheck();
    try {
      const allowed = await this.moderation.isModerator();
      if (!allowed) {
        this.forbidden = true;
        this.reports = [];
        return;
      }
      this.reports = await this.moderation.listOpen();
    } catch (error: unknown) {
      this.forbidden = true;
      this.reports = [];
      await this.toast(parseErrorMessage(error), 'danger');
    } finally {
      this.loading = false;
      this.cdr.markForCheck();
    }
  }

  private async confirm(titleKey: string, messageKey: string): Promise<boolean> {
    const alert = await this.alertCtrl.create({
      header: this.i18n.t(titleKey),
      message: this.i18n.t(messageKey),
      buttons: [
        { text: this.i18n.t('common.cancel'), role: 'cancel' },
        { text: this.i18n.t('moderation.confirm'), role: 'confirm' },
      ],
    });
    await alert.present();
    const { role } = await alert.onDidDismiss();
    return role === 'confirm';
  }

  private async run(
    report: OpenContentReport,
    action: () => Promise<void>,
    doneKey: string,
    dropFromList = true
  ): Promise<void> {
    if (this.busyId) return;
    this.busyId = report.reportId;
    this.cdr.markForCheck();
    try {
      await action();
      if (dropFromList) {
        this.reports = this.reports.filter((row) => row.reportId !== report.reportId);
      }
      await this.toast(this.i18n.t(doneKey), 'success');
    } catch (error: unknown) {
      await this.toast(parseErrorMessage(error), 'danger');
    } finally {
      this.busyId = '';
      this.cdr.markForCheck();
    }
  }

  private async toast(message: string, color: string): Promise<void> {
    const toast = await this.toastCtrl.create({ message, duration: 2800, color });
    await toast.present();
  }
}

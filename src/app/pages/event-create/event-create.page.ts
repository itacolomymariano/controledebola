import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertController, LoadingController } from '@ionic/angular';
import { Subscription, merge } from 'rxjs';
import { Address, emptyAddress } from '../../core/models/address.model';
import { EventType, hasPixKey } from '../../core/models/event.model';
import { EventService } from '../../core/services/event.service';
import { I18nService } from '../../core/services/i18n.service';
import { ParseService } from '../../core/services/parse.service';
import { TeamService } from '../../core/services/team.service';
import { WizardTourService } from '../../core/services/wizard-tour.service';
import {
  clearFormDraft,
  EVENT_CREATE_FORM_DRAFT_KEY,
  readFormDraft,
  writeFormDraft,
} from '../../core/utils/form-draft.util';
import { AddressFormComponent } from '../../shared/components/address-form/address-form.component';

const EVENT_WIZARD_STEPS = ['basics', 'schedule', 'location', 'payment'] as const;
type EventWizardStep = (typeof EVENT_WIZARD_STEPS)[number];

interface EventCreateFormDraft {
  stepIndex: number;
  peladaId: string;
  values: Record<string, unknown>;
}



@Component({

  selector: 'app-event-create',

  templateUrl: './event-create.page.html',

  styleUrls: ['./event-create.page.scss'],

  standalone: false,

})

export class EventCreatePage implements OnInit, OnDestroy {

  peladaId = '';
  extraStartDates: string[] = [];
  draftExtraDate = '';

  eventTypes: { value: EventType; label: string }[] = [];



  form = this.fb.group({

    name: ['', Validators.required],

    type: ['pelada' as EventType, Validators.required],

    startDate: ['', Validators.required],

    startTime: ['', Validators.required],

    endDate: ['', Validators.required],

    endTime: ['', Validators.required],

    address: [emptyAddress()],

    locationComplement: [''],

    participationFee: [0, [Validators.required, Validators.min(0)]],

    pixKey1: [''],

    pixKey2: [''],

    pixKey3: [''],

    homeTeamName: [''],

    awayTeamName: [''],

    homeTeamId: [''],

    awayTeamId: [''],

    gateTicketControlEnabled: [false],

  });



  canSubmit = false;

  invalidHint = '';

  amateurTeams: Array<{ id: string; name: string }> = [];

  readonly wizardSteps = EVENT_WIZARD_STEPS;
  currentStepIndex = 0;

  @ViewChild(AddressFormComponent) private addressForm?: AddressFormComponent;

  private formSub?: Subscription;



  constructor(

    private readonly fb: FormBuilder,

    private readonly eventService: EventService,

    private readonly teamService: TeamService,

    private readonly parseService: ParseService,

    private readonly router: Router,

    private readonly route: ActivatedRoute,

    private readonly loadingCtrl: LoadingController,

    private readonly alertCtrl: AlertController,

    private readonly cdr: ChangeDetectorRef,
    private readonly wizardTour: WizardTourService,
    private readonly i18n: I18nService
  ) {}

  get wizardStep(): EventWizardStep {
    return this.wizardSteps[this.currentStepIndex];
  }

  get wizardProgress(): number {
    return (this.currentStepIndex + 1) / this.wizardSteps.length;
  }

  get wizardProgressLabel(): string {
    return this.i18n.wizardProgress(
      'eventCreateForm.wizard.progress',
      this.currentStepIndex + 1,
      this.wizardSteps.length
    );
  }

  get wizardStepHelpKey(): string {
    return `eventCreateForm.wizard.step.${this.wizardStep}.help`;
  }

  get wizardStepTitle(): string {
    return this.i18n.t(`eventCreateForm.wizard.step.${this.wizardStep}.title`);
  }

  get wizardStepLead(): string {
    return this.i18n.t(`eventCreateForm.wizard.step.${this.wizardStep}.lead`);
  }



  ngOnInit(): void {
    this.eventTypes = [
      { value: 'pelada', label: this.i18n.t('event.type.pelada') },
      { value: 'racha', label: this.i18n.t('event.type.racha') },
    ];

    this.peladaId = this.route.snapshot.queryParamMap.get('peladaId') ?? '';
    this.restoreDraft();
    this.formSub = merge(this.form.statusChanges, this.form.valueChanges).subscribe(() => {
      this.refreshSubmitState();
    });
    this.refreshSubmitState();
  }

  ionViewWillEnter(): void {
    void this.loadAmateurTeams();
  }

  async loadAmateurTeams(): Promise<void> {
    try {
      this.amateurTeams = await this.teamService.listForPicker();
    } catch {
      this.amateurTeams = [];
    }
    this.cdr.markForCheck();
  }

  onHomeTeamPicked(teamId: string): void {
    const team = this.amateurTeams.find((item) => item.id === teamId);
    this.form.patchValue({
      homeTeamId: teamId,
      homeTeamName: team?.name || this.form.get('homeTeamName')?.value || '',
    });
    this.refreshSubmitState();
  }

  onAwayTeamPicked(teamId: string): void {
    const team = this.amateurTeams.find((item) => item.id === teamId);
    this.form.patchValue({
      awayTeamId: teamId,
      awayTeamName: team?.name || this.form.get('awayTeamName')?.value || '',
    });
    this.refreshSubmitState();
  }



  ngOnDestroy(): void {

    this.formSub?.unsubscribe();

  }



  onAddressChanged(): void {

    this.form.get('address')?.updateValueAndValidity({ emitEvent: true });

    this.refreshSubmitState();

  }



  onFieldChange(): void {

    this.refreshSubmitState();

  }



  cancel(): void {

    if (this.peladaId) {
      void this.router.navigate(['/pelada', this.peladaId]);
    } else {
      void this.router.navigateByUrl('/tabs/peladas');
    }

  }



  async submit(): Promise<void> {

    if (!this.parseService.isConfigured) {

      await this.showError(this.i18n.t('eventCreate.error.back4appKeys'));

      return;

    }

    if (!this.peladaId) {

      await this.showError(this.i18n.t('eventCreate.selectPelada'));

      return;

    }



    this.form.markAllAsTouched();

    this.refreshSubmitState();



    if (this.form.invalid || this.invalidHint) {

      await this.showError(this.invalidHint || this.i18n.t('eventCreate.error.requiredFields'));

      return;

    }



    const v = this.form.getRawValue();

    const startTime = this.combineDateTime(v.startDate!, v.startTime!);

    const endTime = this.combineDateTime(v.endDate!, v.endTime!);



    if (endTime <= startTime) {

      await this.showError(this.i18n.t('eventCreate.error.endAfterStart'));

      return;

    }

    const fee = Number(v.participationFee ?? 0);
    if (fee <= 0) {
      const confirmed = await this.confirmZeroParticipationFee();
      if (!confirmed) {
        return;
      }
    }

    const loading = await this.loadingCtrl.create({ message: 'Criando evento...' });

    await loading.present();



    try {
      if (this.extraStartDates.length && v.type !== 'team_match') {
        const slots = this.buildSeriesSlots(startTime, endTime);
        const series = await this.eventService.createSeries({
          peladaId: this.peladaId,
          name: v.name!,
          type: v.type!,
          startTime,
          endTime,
          address: v.address!,
          locationComplement: v.locationComplement?.trim() || undefined,
          participationFee: Number(v.participationFee ?? 0),
          pixKey1: v.pixKey1?.trim() || undefined,
          pixKey2: v.pixKey2?.trim() || undefined,
          pixKey3: v.pixKey3?.trim() || undefined,
          gateTicketControlEnabled: !!v.gateTicketControlEnabled,
          slots,
        });
        await loading.dismiss();
        const alert = await this.alertCtrl.create({
          header: this.i18n.t('eventCreateForm.seriesCreatedHeader'),
          message: this.i18n.t('eventCreateForm.seriesCreatedMessage', { count: series.count }),
          buttons: [this.i18n.t('eventDetail.alert.ok')],
        });
        await alert.present();
        this.wizardTour.completeStepById('pelada-admin-first-event');
        clearFormDraft(EVENT_CREATE_FORM_DRAFT_KEY);
        await this.router.navigate(['/pelada', this.peladaId], { replaceUrl: true });
        return;
      }

      const created = await this.eventService.create({

        peladaId: this.peladaId,

        name: v.name!,

        type: v.type!,

        startTime,

        endTime,

        address: v.address!,

        locationComplement: v.locationComplement?.trim() || undefined,

        participationFee: Number(v.participationFee ?? 0),

        pixKey1: v.pixKey1?.trim() || undefined,

        pixKey2: v.pixKey2?.trim() || undefined,

        pixKey3: v.pixKey3?.trim() || undefined,

        homeTeamName: v.type === 'team_match' ? v.homeTeamName?.trim() || undefined : undefined,

        awayTeamName: v.type === 'team_match' ? v.awayTeamName?.trim() || undefined : undefined,

        homeTeamId: v.type === 'team_match' ? v.homeTeamId?.trim() || undefined : undefined,

        awayTeamId: v.type === 'team_match' ? v.awayTeamId?.trim() || undefined : undefined,

        gateTicketControlEnabled: !!v.gateTicketControlEnabled,

      });

      await loading.dismiss();
      await this.showPushResult(created.push);
      this.wizardTour.completeStepById('pelada-admin-first-event');
      clearFormDraft(EVENT_CREATE_FORM_DRAFT_KEY);
      await this.router.navigate(['/pelada', this.peladaId], { replaceUrl: true });
      return;

    } catch (error: unknown) {

      const message = error instanceof Error ? error.message : 'Nao foi possivel criar o evento.';

      await this.showError(message);

    } finally {

      await loading.dismiss();

    }

  }



  private refreshSubmitState(): void {

    this.invalidHint = this.buildInvalidHint();

    this.canSubmit = this.form.valid && !this.invalidHint;

    this.cdr.markForCheck();

  }



  private buildInvalidHint(): string {

    const missing: string[] = [];

    if (this.form.get('name')?.invalid) missing.push('Nome do evento');

    if (this.form.get('startDate')?.invalid) missing.push('Data de inicio');

    if (this.form.get('startTime')?.invalid) missing.push('Hora de inicio');

    if (this.form.get('endDate')?.invalid) missing.push('Data de termino');

    if (this.form.get('endTime')?.invalid) missing.push('Hora de termino');

    if (this.form.get('address')?.invalid) missing.push('Endereco validado (selecione na lista)');

    if (this.form.get('participationFee')?.invalid) missing.push('Valor da participacao');



    const v = this.form.getRawValue();

    const fee = Number(v.participationFee ?? 0);

    if (fee > 0 && !hasPixKey(v.pixKey1 ?? '', v.pixKey2 ?? '', v.pixKey3 ?? '')) {

      missing.push('Ao menos uma chave PIX');

    }

    if (v.type === 'team_match') {
      if (!String(v.homeTeamName || '').trim()) missing.push('Nome do time mandante');
      if (!String(v.awayTeamName || '').trim()) missing.push('Nome do time visitante');
      if (v.homeTeamId && v.awayTeamId && v.homeTeamId === v.awayTeamId) {
        missing.push('Times mandante e visitante diferentes');
      }
    }



    if (!missing.length) return '';

    return `Falta preencher: ${missing.join(', ')}.`;

  }



  private combineDateTime(date: string, time: string): Date {

    return new Date(`${date}T${time}`);

  }

  addExtraDate(): void {
    const date = this.draftExtraDate.trim();
    const primary = String(this.form.get('startDate')?.value || '');
    if (!date) return;
    if (date === primary || this.extraStartDates.includes(date)) {
      void this.showError(this.i18n.t('eventCreateForm.extraDateDuplicate'));
      return;
    }
    if (this.extraStartDates.length >= 11) {
      void this.showError(this.i18n.t('eventCreateForm.extraDateLimit'));
      return;
    }
    this.extraStartDates = [...this.extraStartDates, date].sort();
    this.draftExtraDate = '';
    this.cdr.markForCheck();
  }

  removeExtraDate(date: string): void {
    this.extraStartDates = this.extraStartDates.filter((item) => item !== date);
    this.cdr.markForCheck();
  }

  private buildSeriesSlots(startTime: Date, endTime: Date): Array<{
    startTime: Date;
    endTime: Date;
    registrationOpensAt: Date;
    registrationClosesAt: Date;
  }> {
    const duration = endTime.getTime() - startTime.getTime();
    const time = `${String(startTime.getHours()).padStart(2, '0')}:${String(startTime.getMinutes()).padStart(2, '0')}`;
    const primary = `${startTime.getFullYear()}-${String(startTime.getMonth() + 1).padStart(2, '0')}-${String(startTime.getDate()).padStart(2, '0')}`;
    const dates = [...new Set([primary, ...this.extraStartDates])].slice(0, 12);
    return dates.map((date) => {
      const slotStart = this.combineDateTime(date, time);
      return {
        startTime: slotStart,
        endTime: new Date(slotStart.getTime() + duration),
        registrationOpensAt: new Date(),
        registrationClosesAt: slotStart,
      };
    });
  }



  private async showPushResult(
    push: { skipped?: string | null; audience?: number; devicesMatched?: number } | null
  ): Promise<void> {
    const devices = Number(push?.devicesMatched || 0);
    const audience = Number(push?.audience || 0);
    const skipped = push?.skipped;
    let message = `Aviso de novo evento enviado para ${devices} aparelho(s) (${audience} pessoa(s) na pelada).`;
    if (!push) {
      message =
        'Evento criado, mas o aviso push nao foi confirmado. Publique o Cloud Code e tente de novo.';
    } else if (skipped === 'empty_audience') {
      message = 'Evento criado. Ninguem alem do admin esta na lista da pelada para receber o aviso.';
    } else if (skipped === 'already_sent') {
      message = 'Evento criado. O aviso de novo evento ja tinha sido enviado.';
    } else if (devices === 0) {
      message =
        'Evento criado, mas nenhum aparelho tem token de notificacao. No outro celular: abra o app logado e ligue Notificacoes no menu.';
    }
    const alert = await this.alertCtrl.create({
      header: this.i18n.t('eventCreate.createdHeader'),
      message,
      buttons: [this.i18n.t('common.ok')],
    });
    await alert.present();
    await alert.onDidDismiss();
  }

  private async showError(message: string): Promise<void> {

    const alert = await this.alertCtrl.create({
      header: this.i18n.t('common.error'),
      message,
      buttons: [this.i18n.t('common.ok')],
    });

    await alert.present();

  }

  async exitWizard(): Promise<void> {
    this.persistDraft();
    const alert = await this.alertCtrl.create({
      header: this.i18n.t('peladaForm.exitWizardHeader'),
      message: this.i18n.t('peladaForm.exitWizardMessage'),
      buttons: [
        { text: this.i18n.t('peladaForm.continueFilling'), role: 'cancel' },
        {
          text: this.i18n.t('peladaForm.exit'),
          role: 'destructive',
          handler: () => this.cancel(),
        },
      ],
    });
    await alert.present();
  }

  goWizardNext(): void {
    if (!this.validateWizardStep()) {
      this.cdr.markForCheck();
      return;
    }
    this.addressForm?.resetIncompleteHint();
    if (this.currentStepIndex < this.wizardSteps.length - 1) {
      this.currentStepIndex += 1;
      this.persistDraft();
      this.cdr.markForCheck();
    }
  }

  goWizardBack(): void {
    if (this.currentStepIndex > 0) {
      this.currentStepIndex -= 1;
      this.persistDraft();
      this.cdr.markForCheck();
    }
  }

  wizardSubmit(): void {
    void this.submit();
  }

  validateWizardStep(): boolean {
    const step = this.wizardStep;
    if (step === 'basics') {
      this.form.get('name')?.markAsTouched();
      if (this.form.get('name')?.invalid) return false;
      const v = this.form.getRawValue();
      if (v.type === 'team_match') {
        if (!String(v.homeTeamName || '').trim() || !String(v.awayTeamName || '').trim()) {
          void this.showError(this.i18n.t('eventCreate.error.teamNamesRequired'));
          return false;
        }
        if (v.homeTeamId && v.awayTeamId && v.homeTeamId === v.awayTeamId) {
          void this.showError(this.i18n.t('eventCreate.error.teamsMustDiffer'));
          return false;
        }
      }
      return true;
    }
    if (step === 'schedule') {
      ['startDate', 'startTime', 'endDate', 'endTime'].forEach((key) =>
        this.form.get(key)?.markAsTouched()
      );
      if (
        this.form.get('startDate')?.invalid ||
        this.form.get('startTime')?.invalid ||
        this.form.get('endDate')?.invalid ||
        this.form.get('endTime')?.invalid
      ) {
        return false;
      }
      const v = this.form.getRawValue();
      const start = this.combineDateTime(v.startDate!, v.startTime!);
      const end = this.combineDateTime(v.endDate!, v.endTime!);
      if (end <= start) {
        void this.showError(this.i18n.t('eventCreate.error.endAfterStart'));
        return false;
      }
      return true;
    }
    if (step === 'location') {
      this.form.get('address')?.markAsTouched();
      return !this.form.get('address')?.invalid;
    }
    return true;
  }

  private restoreDraft(): void {
    const draft = readFormDraft<EventCreateFormDraft>(EVENT_CREATE_FORM_DRAFT_KEY);
    if (!draft?.values) return;
    if (draft.peladaId && this.peladaId && draft.peladaId !== this.peladaId) return;
    this.currentStepIndex = Math.min(
      Math.max(0, draft.stepIndex ?? 0),
      this.wizardSteps.length - 1
    );
    const values = draft.values as Record<string, unknown>;
    this.form.patchValue({
      ...values,
      address: (values['address'] as Address) ?? emptyAddress(),
    });
  }

  private persistDraft(): void {
    writeFormDraft<EventCreateFormDraft>(EVENT_CREATE_FORM_DRAFT_KEY, {
      stepIndex: this.currentStepIndex,
      peladaId: this.peladaId,
      values: this.form.getRawValue() as Record<string, unknown>,
    });
  }

  private async confirmZeroParticipationFee(): Promise<boolean> {
    const alert = await this.alertCtrl.create({
      header: this.i18n.t('eventCreate.zeroFeeHeader'),
      message: this.i18n.t('eventCreate.zeroFeeMessage'),
      buttons: [
        { text: this.i18n.t('eventCreate.zeroFeeReview'), role: 'cancel' },
        { text: this.i18n.t('eventCreate.zeroFeeConfirm'), role: 'confirm' },
      ],
    });
    await alert.present();
    const { role } = await alert.onDidDismiss();
    return role === 'confirm';
  }

}



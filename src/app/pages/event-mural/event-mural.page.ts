import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { MuralTargetRole } from '../../core/models/event-performance.model';
import { I18nService } from '../../core/services/i18n.service';
import { localizedProfileRoleLabel } from '../../core/utils/profile-role-i18n.util';
import { PeladaParticipant } from '../../core/models/pelada-participant.model';
import { MuralHighlights } from '../../core/models/mural-highlights.model';
import { MuralParticipantLocationStats } from '../../core/models/mural-participant-stats.model';
import { MuralShareContext } from '../../core/models/mural-share.model';
import { MuralRankingEntry } from '../../core/models/mural.model';
import { MuralHighlightsService } from '../../core/services/mural-highlights.service';
import { MuralParticipantStatsService } from '../../core/services/mural-participant-stats.service';
import { MuralService } from '../../core/services/mural.service';
import { MuralShareService } from '../../core/services/mural-share.service';
import { EventMediaService } from '../../core/services/event-media.service';
import { ImageLightboxService } from '../../core/services/image-lightbox.service';
import { RegistrationService } from '../../core/services/registration.service';
import { SupportRoleToolsService } from '../../core/services/support-role-tools.service';
import { AthletePerformanceService, MuralPerformanceAnalytics } from '../../core/services/athlete-performance.service';
import {
  buildMuralRankingDisplaySections,
  MuralRankingDisplaySection,
} from '../../core/utils/mural-ranking-display.util';
import { resolveRouteParam } from '../../core/utils/route-param.util';
import {
  muralPlayfulNestedTone,
  muralPlayfulToneForSection,
} from '../../core/utils/mural-playful-tone.util';
import { PlayfulCardTone } from '../../shared/components/playful-card/playful-card.component';

/** Perfis sob "Outros TOP 10..." no mural do evento (pelada e confronto). */
const EVENT_OTHER_TOP10_ROLES: MuralTargetRole[] = [
  'referee',
  'journalist',
  'cameraman',
  'narrator',
  'gandula',
];

const EVENT_PRIMARY_TOP10_ROLES: MuralTargetRole[] = ['athlete', 'skilled_athlete', 'goalkeeper'];

const EVENT_NOTAS_ROLES: MuralTargetRole[] = ['scout', 'masseur', 'kitman'];

export type EventMuralViewId =
  | 'root'
  | 'top10'
  | 'top10-athlete'
  | 'top10-skilled-athlete'
  | 'top10-goalkeeper'
  | 'top10-other'
  | 'top10-role'
  | 'scout'
  | 'scout-qualitative'
  | 'scout-quantitative'
  | 'scout-charts'
  | 'scout-goal-types'
  | 'notas'
  | 'notas-role'
  | 'curiosities'
  | 'curiosities-location'
  | 'curiosities-pro-team'
  | 'curiosities-amateur-team'
  | 'curiosities-height'
  | 'curiosities-fan-checkins'
  | 'curiosities-explore';

export interface EventMuralStackFrame {
  id: EventMuralViewId;
  role?: MuralTargetRole;
}

@Component({
  selector: 'app-event-mural',
  templateUrl: './event-mural.page.html',
  styleUrls: ['./event-mural.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class EventMuralPage implements OnInit, OnDestroy {
  readonly muralPlayfulToneForSection = muralPlayfulToneForSection;

  muralRankNestedTone(parent: PlayfulCardTone, childIndex: number): PlayfulCardTone {
    return muralPlayfulNestedTone(parent, childIndex);
  }
  private localeSub?: Subscription;
  eventId = '';
  loading = true;
  errorMessage = '';
  loadFailed = false;
  participants: PeladaParticipant[] = [];
  muralRankings: Record<MuralTargetRole, MuralRankingEntry[]> = {} as Record<
    MuralTargetRole,
    MuralRankingEntry[]
  >;
  primaryRankingSections: MuralRankingDisplaySection[] = [];
  otherRankingSections: MuralRankingDisplaySection[] = [];
  notasRankingSections: MuralRankingDisplaySection[] = [];
  muralHighlights: MuralHighlights | null = null;
  participantStats: MuralParticipantLocationStats | null = null;
  performanceAnalytics: MuralPerformanceAnalytics | null = null;
  shareContext: MuralShareContext | null = null;
  cloudUnavailable = false;
  voterQuorumMet = true;
  minVotersForHighlights = 3;
  fanCheckInCount = 0;
  viewStack: EventMuralStackFrame[] = [{ id: 'root' }];
  showExtrasMedia = false;
  showExtrasPredictions = false;
  mediaHasRadio = false;
  mediaHasJournal = false;
  mediaHasVideo = false;
  mediaJournalHeadline = '';
  mediaRadioTitle = '';
  mediaVideoTitle = '';
  mediaPressPhotos: Array<{ url: string; label: string }> = [];

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly muralService: MuralService,
    private readonly muralHighlightsService: MuralHighlightsService,
    private readonly muralParticipantStatsService: MuralParticipantStatsService,
    private readonly muralShareService: MuralShareService,
    private readonly registrationService: RegistrationService,
    private readonly eventMediaService: EventMediaService,
    private readonly supportTools: SupportRoleToolsService,
    private readonly performanceService: AthletePerformanceService,
    private readonly cdr: ChangeDetectorRef,
    private readonly i18n: I18nService,
    private readonly imageLightbox: ImageLightboxService
  ) {}

  openPressPhoto(url: string, label: string): void {
    void this.imageLightbox.open(url, label);
  }

  ngOnInit(): void {
    this.localeSub = this.i18n.locale$.subscribe(() => this.cdr.markForCheck());
  }

  ngOnDestroy(): void {
    this.localeSub?.unsubscribe();
  }

  private muralRoleLabel(role: MuralTargetRole): string {
    return localizedProfileRoleLabel(this.i18n, role as never);
  }

  get currentView(): EventMuralStackFrame {
    return this.viewStack[this.viewStack.length - 1] ?? { id: 'root' };
  }

  get isRoot(): boolean {
    return this.currentView.id === 'root';
  }

  get drillTitle(): string {
    const view = this.currentView;
    switch (view.id) {
      case 'top10':
        return this.i18n.t('eventMural.hub.title');
      case 'top10-athlete':
        return this.i18n.t('eventMural.view.top10Athlete');
      case 'top10-skilled-athlete':
        return this.i18n.t('eventMural.view.top10SkilledAthlete');
      case 'top10-goalkeeper':
        return this.i18n.t('eventMural.view.top10Goalkeeper');
      case 'top10-other':
        return this.i18n.t('eventMural.view.top10Other');
      case 'top10-role':
        return view.role
          ? this.i18n.t('eventMural.view.top10RoleTitle', { title: this.muralRoleLabel(view.role) })
          : this.i18n.t('eventMural.hub.title');
      case 'scout':
        return this.i18n.t('eventMural.hub.scoutTitle');
      case 'scout-qualitative':
        return this.i18n.t('eventMural.view.qualitativePerformance');
      case 'scout-quantitative':
        return this.i18n.t('eventMural.view.quantitativePerformance');
      case 'scout-charts':
        return this.i18n.t('eventMural.view.performanceCharts');
      case 'scout-goal-types':
        return this.i18n.t('eventMural.view.goalTypes');
      case 'notas':
        return this.i18n.t('eventMural.hub.notasTitle');
      case 'notas-role':
        return view.role
          ? this.i18n.t('eventMural.view.notasRoleTitle', { title: this.muralRoleLabel(view.role) })
          : this.i18n.t('eventMural.hub.notasTitle');
      case 'curiosities':
        return this.i18n.t('eventMural.hub.curiositiesTitle');
      case 'curiosities-location':
        return this.i18n.t('eventMural.view.participantsByLocation');
      case 'curiosities-pro-team':
        return this.i18n.t('eventMural.view.favoriteProTeam');
      case 'curiosities-amateur-team':
        return this.i18n.t('eventMural.view.favoriteAmateurTeam');
      case 'curiosities-height':
        return this.i18n.t('eventMural.view.tallestShortestAthletes');
      case 'curiosities-fan-checkins':
        return this.i18n.t('eventMural.view.fansWithCheckIn');
      default:
        return this.i18n.t('eventMural.title');
    }
  }

  ionViewWillEnter(): void {
    this.eventId = resolveRouteParam(this.route, 'id');
    this.viewStack = [{ id: 'root' }];
    void this.load();
  }

  retry(): void {
    void this.load();
  }

  pushView(id: EventMuralViewId, role?: MuralTargetRole): void {
    this.viewStack = [...this.viewStack, { id, role }];
    this.cdr.markForCheck();
  }

  popView(): void {
    if (this.viewStack.length <= 1) return;
    this.viewStack = this.viewStack.slice(0, -1);
    this.cdr.markForCheck();
  }

  closeDrillToRoot(): void {
    this.viewStack = [{ id: 'root' }];
    this.cdr.markForCheck();
  }

  toggleExtrasMedia(): void {
    this.showExtrasMedia = !this.showExtrasMedia;
    this.cdr.markForCheck();
  }

  toggleExtrasPredictions(): void {
    this.showExtrasPredictions = !this.showExtrasPredictions;
    this.cdr.markForCheck();
  }

  openMediaHub(): void {
    if (!this.eventId) return;
    void this.router.navigate(['/event', this.eventId, 'mural', 'media']);
  }

  openMediaJournal(): void {
    if (!this.eventId) return;
    void this.router.navigate(['/event', this.eventId, 'mural', 'media', 'journal']);
  }

  openMediaRadio(): void {
    if (!this.eventId) return;
    void this.router.navigate(['/event', this.eventId, 'mural', 'media', 'rádio']);
  }

  openMediaVideo(): void {
    if (!this.eventId) return;
    void this.router.navigate(['/event', this.eventId, 'mural', 'media', 'vídeo']);
  }

  rankingSectionForRole(role: MuralTargetRole): MuralRankingDisplaySection | undefined {
    return (
      this.primaryRankingSections.find((s) => s.role === role) ??
      this.otherRankingSections.find((s) => s.role === role) ??
      this.notasRankingSections.find((s) => s.role === role)
    );
  }

  notasSectionForRole(role: MuralTargetRole): MuralRankingDisplaySection | undefined {
    return this.notasRankingSections.find((s) => s.role === role);
  }

  private async load(): Promise<void> {
    this.loading = true;
    this.errorMessage = '';
    this.loadFailed = false;
    this.cdr.markForCheck();

    if (!this.eventId) {
      this.eventId = resolveRouteParam(this.route, 'id');
    }
    if (!this.eventId) {
      this.errorMessage = 'Evento não identificado. Volte ao detalhe do evento e abra o mural novamente.';
      this.loadFailed = true;
      this.loading = false;
      this.cdr.markForCheck();
      return;
    }

    try {
      await this.ensureParticipants().catch(() => undefined);
      await this.loadMural();
      await Promise.all([
        this.loadShareContext().catch(() => undefined),
        this.loadMediaPreview().catch(() => undefined),
        this.loadFanCheckInCount().catch(() => undefined),
      ]);
    } catch (error: unknown) {
      console.warn('event-mural load failed', error);
      this.errorMessage = 'Não foi possível carregar o mural do evento. Tente novamente.';
      this.loadFailed = true;
    } finally {
      this.loading = false;
      this.cdr.markForCheck();
      this.scrollToEventPhotosIfAsked();
    }
  }

  private scrollToEventPhotosIfAsked(): void {
    if (this.route.snapshot.fragment !== 'event-photos') return;
    setTimeout(() => {
      document.getElementById('event-photos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 350);
  }

  private async loadShareContext(): Promise<void> {
    if (!this.eventId) {
      this.shareContext = null;
      return;
    }
    this.shareContext = await this.muralShareService.buildContextForEventId(this.eventId);
  }

  private async ensureParticipants(): Promise<void> {
    if (!this.eventId) return;
    this.participants = await this.registrationService.listParticipantsForEvent(this.eventId);
  }

  private async loadFanCheckInCount(): Promise<void> {
    this.fanCheckInCount = 0;
    if (!this.eventId) return;
    try {
      const snapshot = await this.supportTools.getEventSupportOpsSnapshot(this.eventId);
      this.fanCheckInCount = snapshot?.fan?.checkIns ?? 0;
    } catch {
      this.fanCheckInCount = 0;
    }
  }

  private async loadMediaPreview(): Promise<void> {
    this.mediaHasRadio = false;
    this.mediaHasJournal = false;
    this.mediaHasVideo = false;
    this.mediaJournalHeadline = '';
    this.mediaRadioTitle = '';
    this.mediaVideoTitle = '';
    this.mediaPressPhotos = [];
    if (!this.eventId) return;
    try {
      const dashboard = await this.eventMediaService.loadDashboard(this.eventId);
      if (!dashboard.cloudAvailable) return;
      this.mediaHasJournal = !!(dashboard.journalReportage || dashboard.journalInterview);
      this.mediaHasRadio = !!(dashboard.radioNarration || dashboard.radioInterview);
      this.mediaHasVideo = !!dashboard.highlightVideo;
      this.mediaJournalHeadline =
        dashboard.journalReportage?.headline || dashboard.journalInterview?.headline || '';
      this.mediaRadioTitle =
        dashboard.radioNarration?.title || dashboard.radioInterview?.title || '';
      this.mediaVideoTitle = dashboard.highlightVideo?.title || '';
      const press: Array<{ url: string; label: string }> = [];
      if (dashboard.journalReportage?.photoUrl) {
        press.push({
          url: dashboard.journalReportage.photoUrl,
          label: dashboard.journalReportage.headline || this.i18n.t('eventMural.hub.mediaJournal'),
        });
      }
      if (dashboard.journalInterview?.photoUrl) {
        press.push({
          url: dashboard.journalInterview.photoUrl,
          label: dashboard.journalInterview.headline || this.i18n.t('eventMural.hub.mediaJournal'),
        });
      }
      this.mediaPressPhotos = press;
    } catch (error: unknown) {
      console.warn('event-mural media preview failed', error);
    }
  }

  private async loadMural(): Promise<void> {
    const dashboard = await this.muralService.loadEventMuralDashboard(this.eventId);
    this.cloudUnavailable = !dashboard.cloudAvailable;
    this.voterQuorumMet = dashboard.voteSummary?.voterQuorumMet !== false;
    this.minVotersForHighlights = dashboard.voteSummary?.minVoters || 3;

    if (dashboard.participants?.length) {
      this.participants = this.muralService.mapCloudParticipants(dashboard.participants);
    }

    this.muralRankings = dashboard.rankings ?? ({} as Record<MuralTargetRole, MuralRankingEntry[]>);
    this.primaryRankingSections = buildMuralRankingDisplaySections(
      EVENT_PRIMARY_TOP10_ROLES,
      this.muralRankings,
      (role) =>
        role === 'skilled_athlete'
          ? this.i18n.t('eventMural.view.top10SkilledAthlete')
          : this.muralRoleLabel(role as never)
    );
    this.otherRankingSections = buildMuralRankingDisplaySections(
      EVENT_OTHER_TOP10_ROLES,
      this.muralRankings,
      (role) => this.muralRoleLabel(role)
    );
    this.notasRankingSections = buildMuralRankingDisplaySections(
      EVENT_NOTAS_ROLES,
      this.muralRankings,
      (role) => this.muralRoleLabel(role)
    );

    try {
      if (dashboard.locationStats) {
        this.participantStats = {
          total: dashboard.locationStats.total,
          byState: dashboard.locationStats.byState ?? [],
          byCity: dashboard.locationStats.byCity ?? [],
          byNeighborhood: dashboard.locationStats.byNeighborhood ?? [],
          members: dashboard.locationStats.members ?? [],
        };
      } else {
        const participantIds = this.participants.map((participant) => participant.userId);
        this.participantStats = await this.muralParticipantStatsService.getLocationStats(
          'event',
          this.eventId,
          participantIds,
          this.participants
        );
      }
    } catch (error: unknown) {
      console.warn('event-mural location stats failed', error);
      this.participantStats = null;
    }

    try {
      this.performanceAnalytics = await this.performanceService.loadMuralAnalytics(
        'event',
        this.eventId
      );
    } catch {
      this.performanceAnalytics = null;
    }

    try {
      this.muralHighlights = await this.muralHighlightsService.getHighlights(
        'event',
        this.eventId,
        this.participants.map((participant) => participant.userId),
        this.participants,
        this.muralRankings
      );
    } catch (error: unknown) {
      console.warn('event-mural highlights failed', error);
      this.muralHighlights = null;
    }

    if (this.cloudUnavailable) {
      this.errorMessage =
        'Publique o Cloud Code atualizado no Back4App para carregar rankings e estatísticas completas.';
    }

    this.cdr.markForCheck();
  }
}

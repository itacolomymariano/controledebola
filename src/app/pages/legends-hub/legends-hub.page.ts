import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AmateurLegendAthlete, AmateurLegendTeam } from '../../core/models/amateur-legend.model';
import { LegendWizardIntent } from '../../core/models/wizard-tour.model';
import { AuthService } from '../../core/services/auth.service';
import { AmateurLegendService } from '../../core/services/amateur-legend.service';
import { normalizeSearchText } from '../../core/utils/search-text.util';

@Component({
  selector: 'app-legends-hub',
  templateUrl: './legends-hub.page.html',
  styleUrls: ['./legends-hub.page.scss'],
  standalone: false,
})
export class LegendsHubPage {
  loading = true;
  search = '';
  athletes: AmateurLegendAthlete[] = [];
  teams: AmateurLegendTeam[] = [];
  wizardTeam = false;
  wizardIntent: LegendWizardIntent | null = null;

  constructor(
    private readonly legendService: AmateurLegendService,
    private readonly auth: AuthService,
    private readonly router: Router,
    private readonly route: ActivatedRoute
  ) {}

  canEditLegend(registeredByUserId: string | undefined): boolean {
    const userId = this.auth.getCurrentUser()?.id;
    return !!userId && !!registeredByUserId && registeredByUserId === userId;
  }

  ionViewWillEnter(): void {
    const wizard = this.route.snapshot.queryParamMap.get('wizard');
    const intent = this.route.snapshot.queryParamMap.get('intent');
    if (wizard === 'legendTeam' && (intent === 'presidente' || intent === 'ex_atleta')) {
      this.wizardTeam = true;
      this.wizardIntent = intent;
    } else {
      this.wizardTeam = false;
      this.wizardIntent = null;
    }
    void this.load();
  }

  get hasExactTeamMatch(): boolean {
    const term = this.search.trim();
    if (!this.wizardTeam || this.loading || term.length < 2) return false;
    return this.teams.some((team) => this.teamNameMatchesTerm(team, term));
  }

  get showExactMissCreate(): boolean {
    const term = this.search.trim();
    return this.wizardTeam && !this.loading && term.length >= 2 && !this.hasExactTeamMatch;
  }

  async load(): Promise<void> {
    this.loading = true;
    try {
      if (this.wizardTeam) {
        this.athletes = [];
        this.teams = await this.legendService.listTeams(this.search);
      } else {
        [this.athletes, this.teams] = await Promise.all([
          this.legendService.listAthletes(this.search),
          this.legendService.listTeams(this.search),
        ]);
      }
    } finally {
      this.loading = false;
    }
  }

  get hasSearchTerm(): boolean {
    return this.search.trim().length >= 2;
  }

  get hasMatches(): boolean {
    return this.athletes.length > 0 || this.teams.length > 0;
  }

  onSearchChange(value: string): void {
    this.search = value;
    void this.load();
  }

  openAthleteForm(): void {
    void this.router.navigate(['/legends/athlete/new'], {
      queryParams: this.legendFormQueryParams(),
    });
  }

  openTeamForm(): void {
    void this.router.navigate(['/legends/team/new'], {
      queryParams: this.legendTeamFormQueryParams(),
    });
  }

  private legendFormQueryParams(): Record<string, string> {
    const term = this.search.trim();
    return term.length >= 2 ? { name: term, apelido: term } : {};
  }

  private legendTeamFormQueryParams(): Record<string, string> {
    const params = this.legendFormQueryParams();
    if (this.wizardIntent) {
      params['relationship'] = this.wizardIntent;
      params['wizard'] = 'legendTeam';
    }
    return params;
  }

  private teamNameMatchesTerm(team: AmateurLegendTeam, term: string): boolean {
    const needle = normalizeSearchText(term);
    if (needle.length < 2) return false;
    const names = [normalizeSearchText(team.name), normalizeSearchText(team.apelido || '')].filter(
      (value) => value.length >= 2
    );
    return names.includes(needle);
  }

  openAthlete(athlete: AmateurLegendAthlete): void {
    if (!athlete.id?.trim()) return;
    void this.router.navigate(['/legends/athlete', athlete.id]);
  }

  openTeam(team: AmateurLegendTeam): void {
    if (!team.id?.trim()) return;
    void this.router.navigate(['/legends/team', team.id], {
      queryParams: this.wizardTeam ? { wizard: 'legendJoin' } : undefined,
    });
  }

  editAthlete(event: Event, athlete: AmateurLegendAthlete): void {
    event.stopPropagation();
    if (!athlete.id?.trim() || !this.canEditLegend(athlete.registeredByUserId)) return;
    void this.router.navigate(['/legends/athlete/edit', athlete.id]);
  }

  editTeam(event: Event, team: AmateurLegendTeam): void {
    event.stopPropagation();
    if (!team.id?.trim() || !this.canEditLegend(team.registeredByUserId)) return;
    void this.router.navigate(['/legends/team/edit', team.id]);
  }

  back(): void {
    void this.router.navigateByUrl('/tabs/profile');
  }
}

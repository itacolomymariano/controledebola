export type WizardStepKind = 'route' | 'choices';

export type WizardChoiceAction = 'share_invite' | 'finish';

export interface WizardTourChoice {
  id: string;
  labelKey: string;
  route?: string;
  action?: WizardChoiceAction;
}

export interface WizardTourStep {
  id: string;
  kind: WizardStepKind;
  titleKey: string;
  bodyKey: string;
  /** Primary CTA for route steps */
  ctaKey?: string;
  /** Skip to next step without opening route (e.g. already found a pelada) */
  secondaryCtaKey?: string;
  route?: string;
  choices?: WizardTourChoice[];
  /** Hide overlay on this route until completePendingStep / completeStepById */
  pauseUntilComplete?: boolean;
}

export const WIZARD_TOUR_AUTH_ROUTES = [
  '/login',
  '/register',
  '/splash',
  '/onboarding',
  '/profile-setup',
];

const ATHLETE_STEP: WizardTourStep = {
  id: 'athlete',
  kind: 'route',
  titleKey: 'coach.athleteTitle',
  bodyKey: 'coach.athleteBody',
  ctaKey: 'coach.athleteCta',
  route: '/athlete-profile/form',
  pauseUntilComplete: true,
};

const PELADA_ROLE_STEP: WizardTourStep = {
  id: 'pelada-role',
  kind: 'choices',
  titleKey: 'coach.wizard.peladaRoleTitle',
  bodyKey: 'coach.wizard.peladaRoleBody',
  choices: [
    { id: 'admin', labelKey: 'coach.wizard.peladaAdmin' },
    { id: 'player', labelKey: 'coach.wizard.peladaPlayer' },
  ],
};

export const PELADA_ADMIN_CREATE_STEP: WizardTourStep = {
  id: 'pelada-admin-create',
  kind: 'route',
  titleKey: 'coach.hint.peladaCreateTitle',
  bodyKey: 'coach.hint.peladaCreateBody',
  ctaKey: 'coach.createPeladaCta',
  route: '/pelada-create',
  pauseUntilComplete: true,
};

export const PELADA_ADMIN_FIRST_EVENT_STEP: WizardTourStep = {
  id: 'pelada-admin-first-event',
  kind: 'route',
  titleKey: 'coach.wizard.peladaFirstEventTitle',
  bodyKey: 'coach.wizard.peladaFirstEventBody',
  ctaKey: 'coach.wizard.peladaFirstEventCta',
  route: '/event-create',
  pauseUntilComplete: true,
};

export const PELADA_PLAYER_SEARCH_STEP: WizardTourStep = {
  id: 'pelada-player-search',
  kind: 'route',
  titleKey: 'coach.wizard.peladaSearchTitle',
  bodyKey: 'coach.wizard.peladaSearchBody',
  ctaKey: 'coach.wizard.openPeladaSearch',
  secondaryCtaKey: 'coach.wizard.continueWithoutJoin',
  route: '/tabs/peladas/lista?wizard=peladaJoin',
  pauseUntilComplete: true,
};

const TEAM_ROLE_STEP: WizardTourStep = {
  id: 'team-role',
  kind: 'choices',
  titleKey: 'coach.wizard.teamRoleTitle',
  bodyKey: 'coach.wizard.teamRoleBody',
  choices: [
    { id: 'president', labelKey: 'coach.wizard.teamPresident' },
    { id: 'player', labelKey: 'coach.wizard.teamPlayer' },
  ],
};

export const TEAM_PRESIDENT_CREATE_STEP: WizardTourStep = {
  id: 'team-president-create',
  kind: 'route',
  titleKey: 'coach.wizard.teamCreateTitle',
  bodyKey: 'coach.wizard.teamCreateBody',
  ctaKey: 'coach.wizard.teamCreateCta',
  route: '/team/form?new=1',
  pauseUntilComplete: true,
};

export type LegendWizardIntent = 'presidente' | 'ex_atleta';

export const LEGEND_TEAM_SEARCH_STEP_ID = 'legend-team-search';
export const LEGEND_ATHLETE_FORM_STEP_ID = 'legend-athlete-form';

const LEGEND_OWNER_STEP: WizardTourStep = {
  id: 'legend-owner',
  kind: 'choices',
  titleKey: 'coach.wizard.legendInactiveOwnerTitle',
  bodyKey: 'coach.wizard.legendInactiveOwnerBody',
  choices: [
    { id: 'yes', labelKey: 'coach.wizard.legendInactiveOwnerYes' },
    { id: 'no', labelKey: 'coach.wizard.legendInactiveOwnerNo' },
  ],
};

const LEGEND_PLAYER_STEP: WizardTourStep = {
  id: 'legend-player',
  kind: 'choices',
  titleKey: 'coach.wizard.legendInactivePlayerTitle',
  bodyKey: 'coach.wizard.legendInactivePlayerBody',
  choices: [
    { id: 'yes', labelKey: 'coach.wizard.legendInactivePlayerYes' },
    { id: 'no', labelKey: 'coach.wizard.legendInactivePlayerNo' },
  ],
};

const LEGEND_ATHLETE_STEP: WizardTourStep = {
  id: 'legend-athlete',
  kind: 'choices',
  titleKey: 'coach.wizard.legendInactiveAthleteTitle',
  bodyKey: 'coach.wizard.legendInactiveAthleteBody',
  choices: [
    { id: 'yes', labelKey: 'coach.wizard.legendInactiveAthleteYes' },
    { id: 'no', labelKey: 'coach.wizard.legendInactiveAthleteNo' },
  ],
};

export function legendTeamSearchStep(intent: LegendWizardIntent): WizardTourStep {
  return {
    id: LEGEND_TEAM_SEARCH_STEP_ID,
    kind: 'route',
    titleKey: 'coach.wizard.legendInactiveSearchTitle',
    bodyKey: 'coach.wizard.legendInactiveSearchBody',
    ctaKey: 'coach.wizard.legendInactiveSearchCta',
    secondaryCtaKey: 'coach.wizard.legendInactiveSearchSkip',
    route: `/legends?wizard=legendTeam&intent=${intent}`,
    pauseUntilComplete: true,
  };
}

export const LEGEND_ATHLETE_FORM_STEP: WizardTourStep = {
  id: LEGEND_ATHLETE_FORM_STEP_ID,
  kind: 'route',
  titleKey: 'coach.wizard.legendInactiveAthleteFormTitle',
  bodyKey: 'coach.wizard.legendInactiveAthleteFormBody',
  ctaKey: 'coach.wizard.legendInactiveAthleteFormCta',
  secondaryCtaKey: 'coach.wizard.legendInactiveSearchSkip',
  route: '/legends/athlete/new?wizard=legendAthlete',
  pauseUntilComplete: true,
};

function legendPromptSteps(): WizardTourStep[] {
  return [LEGEND_OWNER_STEP, LEGEND_PLAYER_STEP, LEGEND_ATHLETE_STEP];
}

export const TEAM_PLAYER_SEARCH_STEP: WizardTourStep = {
  id: 'team-player-search',
  kind: 'route',
  titleKey: 'coach.wizard.teamSearchTitle',
  bodyKey: 'coach.wizard.teamSearchBody',
  ctaKey: 'coach.wizard.openTeamSearch',
  secondaryCtaKey: 'coach.wizard.continueWithoutJoin',
  route: '/tabs/peladas/times?wizard=teamJoin',
  pauseUntilComplete: true,
};

export const INVITE_FINISH_STEP: WizardTourStep = {
  id: 'invite-finish',
  kind: 'choices',
  titleKey: 'coach.hint.inviteTitle',
  bodyKey: 'coach.wizard.inviteFinishBody',
  choices: [
    { id: 'share', labelKey: 'coach.wizard.shareApp', action: 'share_invite' },
    { id: 'done', labelKey: 'coach.wizard.finishHome', action: 'finish' },
  ],
};

const OTHER_WELCOME_STEP: WizardTourStep = {
  id: 'other-welcome',
  kind: 'route',
  titleKey: 'coach.wizard.otherWelcomeTitle',
  bodyKey: 'coach.wizard.otherWelcomeBody',
  ctaKey: 'coach.wizard.otherWelcomeCta',
  route: '/tabs/home',
};

const MURAL_STEP: WizardTourStep = {
  id: 'mural',
  kind: 'route',
  titleKey: 'coach.hint.voteTitle',
  bodyKey: 'coach.hint.voteBody',
  ctaKey: 'coach.muralCta',
  route: '/tabs/mural',
};

export function peladaBranchTail(choiceId: string): WizardTourStep[] {
  if (choiceId === 'admin') {
    return [PELADA_ADMIN_CREATE_STEP, PELADA_ADMIN_FIRST_EVENT_STEP, INVITE_FINISH_STEP];
  }
  return [PELADA_PLAYER_SEARCH_STEP, INVITE_FINISH_STEP];
}

export function teamBranchTail(choiceId: string): WizardTourStep[] {
  if (choiceId === 'president') {
    return [TEAM_PRESIDENT_CREATE_STEP, INVITE_FINISH_STEP];
  }
  return [TEAM_PLAYER_SEARCH_STEP, INVITE_FINISH_STEP];
}

export function buildPeladaWizardFlow(
  includeAthlete: boolean,
  includeLegendPrompt = true
): WizardTourStep[] {
  const steps: WizardTourStep[] = [];
  if (includeAthlete) steps.push(ATHLETE_STEP);
  if (includeLegendPrompt) steps.push(...legendPromptSteps());
  steps.push(PELADA_ROLE_STEP);
  return steps;
}

export function buildTeamWizardFlow(
  includeAthlete: boolean,
  includeLegendPrompt = true
): WizardTourStep[] {
  const steps: WizardTourStep[] = [];
  if (includeAthlete) steps.push(ATHLETE_STEP);
  if (includeLegendPrompt) steps.push(...legendPromptSteps());
  steps.push(TEAM_ROLE_STEP);
  return steps;
}

export function buildOtherWizardFlow(
  includeRoleHint: WizardTourStep | null,
  includeLegendPrompt = true
): WizardTourStep[] {
  const steps: WizardTourStep[] = [];
  if (includeLegendPrompt) steps.push(...legendPromptSteps());
  steps.push(PELADA_PLAYER_SEARCH_STEP);
  if (includeRoleHint) steps.push(includeRoleHint);
  steps.push(MURAL_STEP, INVITE_FINISH_STEP);
  return steps;
}

export function roleHintStepForPrimaryRole(role: string | null | undefined): WizardTourStep | null {
  if (role === 'referee') {
    return {
      id: 'role-hint-referee',
      kind: 'choices',
      titleKey: 'coach.sumulaTitle',
      bodyKey: 'coach.sumulaBody',
      choices: [{ id: 'continue', labelKey: 'coach.wizard.continueAfterPelada' }],
    };
  }
  if (role === 'scout') {
    return {
      id: 'role-hint-scout',
      kind: 'choices',
      titleKey: 'coach.scoutTitle',
      bodyKey: 'coach.scoutBody',
      choices: [{ id: 'continue', labelKey: 'coach.wizard.continueAfterPelada' }],
    };
  }
  return null;
}

/** @deprecated Menu fallback when no participation choice stored */
export const WIZARD_TOUR_LEGACY_STEPS: WizardTourStep[] = [
  ATHLETE_STEP,
  {
    id: 'find-pelada',
    kind: 'route',
    titleKey: 'coach.findPeladaTitle',
    bodyKey: 'coach.findPeladaBody',
    ctaKey: 'coach.findPeladaCta',
    route: '/tabs/search',
  },
  PELADA_ADMIN_CREATE_STEP,
  {
    id: 'next-event',
    kind: 'route',
    titleKey: 'coach.nextEventTitle',
    bodyKey: 'coach.nextEventBody',
    ctaKey: 'coach.nextEventCta',
    route: '/tabs/peladas/lista',
  },
  INVITE_FINISH_STEP,
  MURAL_STEP,
  {
    id: 'legend',
    kind: 'route',
    titleKey: 'coach.hint.legendTitle',
    bodyKey: 'coach.hint.legendBody',
    ctaKey: 'coach.legendCta',
    route: '/legends',
  },
];

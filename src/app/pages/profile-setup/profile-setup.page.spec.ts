import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { IonicModule } from '@ionic/angular';
import { AppStorageService } from '../../core/services/app-storage.service';
import { AthleteProfileService } from '../../core/services/athlete-profile.service';
import { AuthService } from '../../core/services/auth.service';
import { FanProfileService } from '../../core/services/fan-profile.service';
import { I18nService } from '../../core/services/i18n.service';
import { RoleProfileService } from '../../core/services/role-profile.service';
import { SharedModule } from '../../shared/shared.module';
import { ProfileSetupPage } from './profile-setup.page';

describe('ProfileSetupPage', () => {
  let component: ProfileSetupPage;
  let fixture: ComponentFixture<ProfileSetupPage>;
  let storage: jasmine.SpyObj<
    Pick<
      AppStorageService,
      | 'getWizardPath'
      | 'getProfileSetupDraft'
      | 'setProfileSetupDraft'
      | 'clearProfileSetupDraft'
      | 'setProfileWizardComplete'
      | 'isProfileWizardComplete'
      | 'clearWizardPath'
      | 'setWizardTourDismissed'
    >
  >;
  let router: jasmine.SpyObj<Pick<Router, 'navigateByUrl'>>;

  beforeEach(async () => {
    storage = jasmine.createSpyObj('AppStorageService', [
      'getWizardPath',
      'getProfileSetupDraft',
      'setProfileSetupDraft',
      'clearProfileSetupDraft',
      'setProfileWizardComplete',
      'isProfileWizardComplete',
      'clearWizardPath',
      'setWizardTourDismissed',
    ]);
    storage.getWizardPath.and.resolveTo(null);
    storage.getProfileSetupDraft.and.resolveTo(null);
    storage.setProfileSetupDraft.and.resolveTo(undefined);
    storage.clearProfileSetupDraft.and.resolveTo(undefined);
    storage.setProfileWizardComplete.and.resolveTo(undefined);
    storage.isProfileWizardComplete.and.resolveTo(false);
    storage.clearWizardPath.and.resolveTo(undefined);
    storage.setWizardTourDismissed.and.resolveTo(undefined);

    router = jasmine.createSpyObj('Router', ['navigateByUrl']);
    router.navigateByUrl.and.resolveTo(true);

    await TestBed.configureTestingModule({
      declarations: [ProfileSetupPage],
      imports: [IonicModule.forRoot(), ReactiveFormsModule, SharedModule],
      providers: [
        { provide: Router, useValue: router },
        {
          provide: AuthService,
          useValue: {
            setPrimaryRole: jasmine.createSpy('setPrimaryRole'),
            getCurrentUser: () => ({ id: 'user-1' }),
          },
        },
        { provide: AthleteProfileService, useValue: { create: jasmine.createSpy('create') } },
        { provide: FanProfileService, useValue: {} },
        { provide: RoleProfileService, useValue: {} },
        { provide: AppStorageService, useValue: storage },
        {
          provide: I18nService,
          useValue: {
            t: (key: string) => key,
            wizardProgress: (key: string) => key,
            locale$: of('pt-BR'),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileSetupPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await component.ionViewWillEnter();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('starts with the five featured roles and reveals the rest from Outros', () => {
    expect(component.pickList).toBe('featured');
    expect(component.visibleRoles).toEqual([
      'athlete',
      'referee',
      'coach',
      'physical_trainer',
      'scout',
    ]);
    expect(component.roleCardLabel('referee')).toBe('profileSetup.pickRole.referee');
    expect(component.roleCardLabel('athlete')).toBe('profileRole.athlete');
    fixture.detectChanges();
    const featuredText = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(featuredText).toContain('profileSetup.pickRole.referee');
    expect(featuredText).toContain('profileSetup.pickOthers');
    expect(featuredText).not.toContain('profileRole.fan');

    component.showOtherRoles();
    fixture.detectChanges();
    expect(component.pickList).toBe('others');
    expect(component.visibleRoles).toContain('fan');
    expect(component.visibleRoles).not.toContain('athlete');
    expect(component.selectedRole).toBeNull();
    const othersText = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(othersText).toContain('profileRole.fan');
    expect(othersText).toContain('profileSetup.otherPickTitle');
    expect(othersText).not.toContain('profileSetup.pickOthers');

    component.backToFeaturedPick();
    expect(component.pickList).toBe('featured');
  });

  it('returns from an other-role wizard to the others list', () => {
    component.showOtherRoles();
    component.selectRole('fan');
    component.continueFromPick();
    expect(component.setupPhase).toBe('fan');
    component.backToRolePick();
    expect(component.setupPhase).toBe('pick');
    expect(component.pickList).toBe('others');
    expect(component.selectedRole).toBe('fan');
  });

  it('restores the others list from the draft', async () => {
    storage.getProfileSetupDraft.and.resolveTo({ pickList: 'others', setupPhase: 'pick' });
    await component.ionViewWillEnter();
    expect(component.pickList).toBe('others');
    expect(component.visibleRoles).toContain('journalist');
  });

  it('opens the referee wizard when that card is chosen', () => {
    component.selectRole('referee');
    expect(component.setupPhase).toBe('pro');
    expect(component.selectedRole).toBe('referee');
    expect(component.proSteps.length).toBeGreaterThan(0);
  });

  it('advances athlete wizard from positions to measures', () => {
    expect(component.setupPhase).toBe('pick');
    component.selectRole('athlete');
    component.continueFromPick();
    expect(component.currentAthleteStep).toBe('positions');
    component.athleteForm.patchValue({
      primaryPosition: 'Goleiro',
      shoeSize: 42,
      heightMeter: 1,
      heightCm: 75,
      weight: 80,
    });
    expect(component.validateCurrentWizardStep()).toBeTrue();
    component.goWizardNext();
    expect(component.currentAthleteStep).toBe('measures');
  });

  it('showOrganizerQuestion sets organizer phase and dismisses tour', async () => {
    await component.showOrganizerQuestion();
    expect(component.setupPhase).toBe('organizer');
    expect(storage.setProfileWizardComplete).toHaveBeenCalled();
    expect(storage.clearWizardPath).toHaveBeenCalled();
    expect(storage.clearProfileSetupDraft).toHaveBeenCalled();
    expect(storage.setWizardTourDismissed).toHaveBeenCalledWith('user-1');
  });

  it('keeps the organizer question when the profile wizard is already complete', async () => {
    storage.isProfileWizardComplete.and.resolveTo(true);
    await component.ionViewWillEnter();
    expect(component.setupPhase).toBe('organizer');
  });

  it('organizer No navigates to peladas tab', async () => {
    await component.showOrganizerQuestion();
    await component.navigateOrganizerNo();
    expect(router.navigateByUrl).toHaveBeenCalledWith('/tabs/peladas', { replaceUrl: true });
  });
});
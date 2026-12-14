import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { formatAppReleaseFullLabel } from '../../core/constants/app-release-display.util';
import { AppStorageService } from '../../core/services/app-storage.service';

type OnboardingStep = 'welcome' | 'about';

@Component({
  selector: 'app-onboarding',
  templateUrl: './onboarding.page.html',
  styleUrls: ['./onboarding.page.scss'],
  standalone: false,
})
export class OnboardingPage {
  step: OnboardingStep = 'welcome';
  readonly appVersion = formatAppReleaseFullLabel();

  constructor(
    private readonly router: Router,
    private readonly route: ActivatedRoute,
    private readonly storage: AppStorageService
  ) {}

  ionViewWillEnter(): void {
    const stepParam = this.route.snapshot.queryParamMap.get('step');
    if (stepParam === 'about' || stepParam === 'welcome') {
      this.step = stepParam;
    }
  }

  goToAbout(): void {
    this.step = 'about';
  }

  async goToRegister(): Promise<void> {
    await this.router.navigateByUrl('/register');
  }

  back(): void {
    if (this.step === 'about') {
      this.step = 'welcome';
    }
  }

  async skipToRegister(): Promise<void> {
    await this.storage.setOnboardingComplete();
    await this.storage.clearWizardPath();
    await this.router.navigateByUrl('/register', { replaceUrl: true });
  }
}
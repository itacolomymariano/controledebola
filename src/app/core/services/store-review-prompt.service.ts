import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { InAppReview } from '@capacitor-community/in-app-review';

import { AppStorageService } from './app-storage.service';

/** Intervalo entre pedidos. A loja ainda pode recusar mostrar o diálogo. */
const REVIEW_INTERVAL_MS = 120 * 24 * 60 * 60 * 1000;
/** Espera o painel de compartilhar fechar antes do diálogo do sistema. */
const REVIEW_DELAY_MS = 900;

/**
 * Pede avaliação na App Store / Google Play pelo API oficial, sem prêmio.
 * Na web o plugin não abre diálogo — a chamada é ignorada.
 */
@Injectable({ providedIn: 'root' })
export class StoreReviewPromptService {
  private pending = false;

  constructor(private readonly storage: AppStorageService) {}

  maybeRequestAfterPositiveShare(): void {
    if (!Capacitor.isNativePlatform() || this.pending) return;
    this.pending = true;
    window.setTimeout(() => {
      void this.requestIfDue().finally(() => {
        this.pending = false;
      });
    }, REVIEW_DELAY_MS);
  }

  private async requestIfDue(): Promise<void> {
    try {
      const last = await this.storage.getStoreReviewPromptAt();
      if (last && Date.now() - last < REVIEW_INTERVAL_MS) return;
      await InAppReview.requestReview();
      await this.storage.setStoreReviewPromptAt(Date.now());
    } catch (error: unknown) {
      console.warn('store review prompt skipped', error);
    }
  }
}

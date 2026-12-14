import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, forwardRef } from '@angular/core';
import {
  ControlValueAccessor,
  FormBuilder,
  NG_VALIDATORS,
  NG_VALUE_ACCESSOR,
  ValidationErrors,
  Validator,
  Validators,
} from '@angular/forms';
import {
  Subscription,
  debounceTime,
  distinctUntilChanged,
  switchMap,
  map,
} from 'rxjs';
import {
  Address,
  AddressSuggestion,
  emptyAddress,
  formatZipCode,
  getMissingAddressFields,
  isAddressComplete,
  isAddressEmpty,
  normalizeBrazilUf,
  normalizeZipCode,
} from '../../../core/models/address.model';
import { AddressGeocodingService } from '../../../core/services/address-geocoding.service';

@Component({
  selector: 'app-address-form',
  templateUrl: './address-form.component.html',
  styleUrls: ['./address-form.component.scss'],
  standalone: false,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => AddressFormComponent),
      multi: true,
    },
    {
      provide: NG_VALIDATORS,
      useExisting: forwardRef(() => AddressFormComponent),
      multi: true,
    },
  ],
})
export class AddressFormComponent implements OnInit, OnDestroy, ControlValueAccessor, Validator {
  @Input() title = 'Endereco';
  @Input() showTitle = true;
  /** inline = ion-note abaixo do titulo; help = sem note (ajuda externa). */
  @Input() hintMode: 'inline' | 'help' = 'inline';
  @Input() required = true;
  @Output() readonly addressChange = new EventEmitter<void>();

  form = this.fb.group({
    streetQuery: [''],
    street: ['', Validators.required],
    neighborhood: ['', Validators.required],
    city: ['', Validators.required],
    state: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(2)]],
    zipCode: ['', Validators.required],
    latitude: [null as number | null],
    longitude: [null as number | null],
  });

  suggestions: AddressSuggestion[] = [];
  searching = false;
  geocoded = false;
  searchError = '';
  applying = false;
  /** Só exibe aviso amarelo após o pai chamar armIncompleteHint (tentativa de avanço). */
  private incompleteHintArmed = false;

  private subs = new Subscription();
  /** Texto da sugestão aceita. Digitação anterior não pode apagar essa escolha. */
  private lockedQuery: string | null = null;
  private onChange: (value: Address) => void = () => undefined;
  private onTouched: () => void = () => undefined;
  private onValidatorChange: () => void = () => undefined;

  constructor(
    private readonly fb: FormBuilder,
    private readonly geocoding: AddressGeocodingService
  ) {}

  ngOnInit(): void {
    this.lockAutoFields();

    this.subs.add(
      this.form.valueChanges.subscribe(() => {
        if (this.applying) return;
        const query = (this.form.get('streetQuery')?.value ?? '').trim();
        const street = (this.form.get('street')?.value ?? '').trim();
        if (!this.geocoded || (query.length > 0 && query !== street)) return;
        this.emitValue();
        this.notifyValidationChange();
      })
    );

    this.subs.add(
      this.form
        .get('streetQuery')!
        .valueChanges.pipe(
          debounceTime(400),
          map((value) => (value ?? '').trim()),
          distinctUntilChanged(),
          switchMap((query) => this.searchForQuery(query))
        )
        .subscribe((result) => {
          const current = (this.form.get('streetQuery')?.value ?? '').trim();
          if (this.applying) {
            this.searching = false;
            return;
          }
          if (result.query !== current) return;
          if (this.lockedQuery && current === this.lockedQuery) {
            this.searching = false;
            this.suggestions = [];
            return;
          }
          this.searching = false;
          this.suggestions = result.suggestions;
          this.searchError = result.error;
        })
    );
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }

  /** Uma vez por texto estável. Não mexe no que a pessoa está digitando. */
  private releaseConfirmedSelection(query: string): void {
    if (this.applying || (!this.lockedQuery && !this.geocoded)) return;
    if (this.lockedQuery && query === this.lockedQuery) return;
    this.lockedQuery = null;
    this.geocoded = false;
    this.suggestions = [];
    this.searchError = '';
    this.form.patchValue(
      {
        street: '',
        neighborhood: '',
        city: '',
        state: '',
        zipCode: '',
        latitude: null,
        longitude: null,
      },
      { emitEvent: false }
    );
  }

  private searchForQuery(query: string): Promise<{
    query: string;
    suggestions: AddressSuggestion[];
    error: string;
  }> {
    this.releaseConfirmedSelection(query);
    if (this.applying || (this.lockedQuery && query === this.lockedQuery) || query.length < 4) {
      this.searching = false;
      return Promise.resolve({ query, suggestions: [], error: '' });
    }
    this.searching = true;
    this.searchError = '';
    return this.geocoding
      .searchStreet(query)
      .then((suggestions) => ({ query, suggestions, error: '' }))
      .catch((error: unknown) => ({
        query,
        suggestions: [] as AddressSuggestion[],
        error: error instanceof Error ? error.message : 'Erro na busca.',
      }));
  }

  writeValue(value: Address | null): void {
    const currentQuery = (this.form.get('streetQuery')?.value ?? '').trim();
    const incomingStreet = (value?.street ?? '').trim();
    const typing = !this.geocoded && currentQuery.length > 0 && currentQuery !== incomingStreet;
    if (typing || this.applying) return;

    if (!value) {
      this.form.reset(emptyAddress(), { emitEvent: false });
      this.geocoded = false;
      this.lockedQuery = null;
      return;
    }

    this.form.patchValue(
      {
        streetQuery: value.street ?? '',
        street: value.street ?? '',
        neighborhood: value.neighborhood ?? '',
        city: value.city ?? '',
        state: normalizeBrazilUf(value.state),
        zipCode: value.zipCode ?? '',
        latitude: value.latitude ?? null,
        longitude: value.longitude ?? null,
      },
      { emitEvent: false }
    );
    this.geocoded = isAddressComplete(value);
    if (this.geocoded) this.lockedQuery = incomingStreet;
  }

  registerOnChange(fn: (value: Address) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  registerOnValidatorChange(fn: () => void): void {
    this.onValidatorChange = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    if (isDisabled) {
      this.form.disable({ emitEvent: false });
    } else {
      this.form.enable({ emitEvent: false });
      this.lockAutoFields();
    }
  }

  validate(): ValidationErrors | null {
    const address = this.readAddress();
    if (!this.required && isAddressEmpty(address)) {
      return null;
    }
    return isAddressComplete(address) ? null : { addressIncomplete: true };
  }

  selectSuggestion(suggestion: AddressSuggestion): void {
    void this.applySuggestion(suggestion);
  }

  async onZipBlur(): Promise<void> {
    const zip = normalizeZipCode(this.form.get('zipCode')?.value ?? '');
    if (zip.length !== 8) return;

    this.form.patchValue({ zipCode: formatZipCode(zip) }, { emitEvent: false });

    if (this.geocoded) {
      this.emitValue();
      this.notifyValidationChange();
      return;
    }

    const partial = await this.geocoding.lookupZipCode(zip);
    if (!partial) {
      this.notifyValidationChange();
      return;
    }

    this.form.patchValue({
      street: this.form.get('street')?.value || partial.street || '',
      neighborhood: this.form.get('neighborhood')?.value || partial.neighborhood || '',
      city: partial.city ?? this.form.get('city')?.value,
      state: partial.state ?? this.form.get('state')?.value,
    });

    this.emitValue();
    this.notifyValidationChange();
  }

  markTouched(): void {
    this.onTouched();
  }

  armIncompleteHint(): void {
    this.incompleteHintArmed = true;
  }

  resetIncompleteHint(): void {
    this.incompleteHintArmed = false;
  }

  get isComplete(): boolean {
    return isAddressComplete(this.readAddress());
  }

  get showIncompleteHint(): boolean {
    if (!this.incompleteHintArmed) return false;
    if (this.applying || this.isComplete) return false;
    if (!this.required && isAddressEmpty(this.readAddress())) return false;
    return this.missingFields.length > 0;
  }

  get missingFields(): string[] {
    return getMissingAddressFields(this.readAddress());
  }

  private async applySuggestion(suggestion: AddressSuggestion): Promise<void> {
    this.searching = false;
    this.suggestions = [];
    this.applying = true;
    this.geocoded = true;

    const addr = suggestion.address;
    this.lockedQuery = addr.street.trim();
    this.form.patchValue(
      {
        streetQuery: addr.street,
        street: addr.street,
        neighborhood: addr.neighborhood,
        city: addr.city,
        state: addr.state,
        zipCode: addr.zipCode || this.form.get('zipCode')?.value,
        latitude: addr.latitude ?? null,
        longitude: addr.longitude ?? null,
      },
      { emitEvent: false }
    );
    this.emitValue();

    const needsDetails =
      !addr.neighborhood?.trim() || !addr.city?.trim() || normalizeBrazilUf(addr.state).length !== 2;
    const needsZip = normalizeZipCode(String(addr.zipCode || '')).length !== 8;
    const tasks: Promise<void>[] = [];
    if (needsDetails && addr.latitude != null && addr.longitude != null) {
      tasks.push(
        this.geocoding.reverseGeocode(addr.latitude, addr.longitude).then((partial) => {
          this.mergePartialAddress(partial);
        })
      );
    }
    if (needsZip) {
      tasks.push(this.fillZipIfMissing());
    }
    if (tasks.length) await Promise.all(tasks);

    this.emitValue();
    this.notifyValidationChange();
    this.onTouched();
    this.applying = false;
  }

  private mergePartialAddress(partial: Partial<Address>): void {
    const current = this.form.getRawValue();
    this.form.patchValue(
      {
        street: current.street || partial.street || '',
        neighborhood: current.neighborhood || partial.neighborhood || '',
        city: current.city || partial.city || '',
        state: current.state || partial.state || '',
        zipCode: current.zipCode || partial.zipCode || '',
      },
      { emitEvent: false }
    );
  }

  private async fillZipIfMissing(): Promise<void> {
    const zip = normalizeZipCode(this.form.get('zipCode')?.value ?? '');
    if (zip.length === 8) {
      this.form.patchValue({ zipCode: formatZipCode(zip) }, { emitEvent: false });
      return;
    }

    const city = this.form.get('city')?.value;
    const state = this.form.get('state')?.value;
    const street = this.form.get('street')?.value;
    if (!city || !state || !street) return;

    try {
      const zipCode = await this.geocoding.lookupZipByStreet(state, city, street);
      if (zipCode) {
        this.form.patchValue({ zipCode }, { emitEvent: false });
        return;
      }
    } catch {
      // tenta o reverso abaixo
    }

    const latitude = this.form.get('latitude')?.value;
    const longitude = this.form.get('longitude')?.value;
    if (latitude == null || longitude == null) return;
    try {
      const partial = await this.geocoding.reverseGeocode(latitude, longitude);
      if (partial.zipCode) {
        this.form.patchValue({ zipCode: partial.zipCode }, { emitEvent: false });
      }
    } catch {
      // usuario pode preencher CEP manualmente
    }
  }

  private readAddress(): Address {
    const v = this.form.getRawValue();
    return {
      street: (v.street ?? '').trim(),
      neighborhood: (v.neighborhood ?? '').trim(),
      city: (v.city ?? '').trim(),
      state: normalizeBrazilUf(v.state),
      zipCode: formatZipCode(v.zipCode ?? ''),
      latitude: v.latitude ?? undefined,
      longitude: v.longitude ?? undefined,
    };
  }

  private emitValue(): void {
    this.onChange(this.readAddress());
    this.addressChange.emit();
    queueMicrotask(() => this.onValidatorChange());
  }

  private notifyValidationChange(): void {
    queueMicrotask(() => this.onValidatorChange());
  }

  private lockAutoFields(): void {
    for (const name of ['street', 'neighborhood', 'city', 'state', 'zipCode']) {
      this.form.get(name)?.disable({ emitEvent: false });
    }
  }
}

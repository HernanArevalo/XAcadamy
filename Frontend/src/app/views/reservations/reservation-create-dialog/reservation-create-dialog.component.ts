import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import { AlertasService } from '@/core/services/alertas/alertas.service';

@Component({
  selector: 'app-reservation-create-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatDialogActions,
    MatDialogTitle,
    MatDialogContent,
    ReactiveFormsModule
  ],
  templateUrl: './reservation-create-dialog.component.html',
  styleUrl: './reservation-create-dialog.component.css'
})
export class ReservationCreateDialogComponent {

  private fb = inject(FormBuilder);
  readonly dialogRef = inject(MatDialogRef<ReservationCreateDialogComponent>);
  data = inject(MAT_DIALOG_DATA);

  paymentForm: FormGroup = this.fb.group({
    cardName: ['', Validators.required],
    cardNumber: ['', [Validators.required, Validators.minLength(16), Validators.maxLength(20)]],
    expirationMonth: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(2)]],
    expirationYear: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(2)]],
    securityCode: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(4)]],
  });
  

  constructor(
    private alertasService: AlertasService
  ) {}

  formatSchedule(time: string): string {
    return time?.slice(0, 5) || '';
  }

  save() {
    if (this.paymentForm.invalid) {
      this.alertasService.error('Datos de tarjeta inválidos', 'Por favor complete todos los campos correctamente.');
      return;
    }

    const paymentData = this.paymentForm.value;

    this.alertasService.success('¡Turno reservado!', 'Reserva de turno exitosa.');
    this.dialogRef.close({ reservationConfirmed: true, paymentData });
  }

  close() {
    this.dialogRef.close(false);
  }

  formatCardNumber() {
    const input = this.paymentForm.get('cardNumber');
    if (!input) return;
    let value = input.value.replace(/\D/g, '');
    value = value.substring(0, 16);
    value = value.replace(/(.{4})/g, '$1 ').trim();
    input.setValue(value, { emitEvent: false });
  }

  formatExpiration() {
    const input = this.paymentForm.get('expiration');
    if (!input) return;
    let value = input.value.replace(/\D/g, '');
    if (value.length > 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    input.setValue(value, { emitEvent: false });
  }

  formatSecurityCode() {
    const input = this.paymentForm.get('securityCode');
    if (!input) return;
    let value = input.value.replace(/\D/g, '');
    value = value.substring(0, 3);
    input.setValue(value, { emitEvent: false });
  }
  onCardNameInput(event: Event) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^A-Za-z\s]/g, '');
    this.paymentForm.get('cardName')?.setValue(input.value, { emitEvent: false });
  }
  
  onCardNumberInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '').substring(0, 16);
    const cardType = this.getCardType(value);
    const formatted = value.replace(/(.{4})/g, '$1 ').trim();
    input.value = formatted;
    this.paymentForm.get('cardNumber')?.setValue(formatted, { emitEvent: false });
  }
  
  onMonthInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '').substring(0, 2);
    if (value.length === 2) {
      const month = parseInt(value, 10);
      if (month < 1) value = '01';
      else if (month > 12) value = '12';
    }
    input.value = value;
    this.paymentForm.get('expirationMonth')?.setValue(value, { emitEvent: false });
  }
  
  onYearInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '').substring(0, 2);
    if (value.length === 2) {
      const year = parseInt(value, 10);
      if (year < 25) value = '25';
    }
    input.value = value;
    this.paymentForm.get('expirationYear')?.setValue(value, { emitEvent: false });
  }
  
  onCVVInput(event: Event) {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/\D/g, '').substring(0, 3);
    input.value = value;
    this.paymentForm.get('securityCode')?.setValue(value, { emitEvent: false });
  }
  getCardType(cardNumber: string): string {
    if (!cardNumber) return '';
  
    const cleaned = cardNumber.replace(/\s+/g, '');
  
    if (/^4/.test(cleaned)) {
      return 'Visa';
    } else if (/^(5|2)/.test(cleaned)) {
      return 'Mastercard';
    } else if (/^3/.test(cleaned)) {
      return 'American Express';
    } else {
      return 'Desconocido';
    }
  }
}

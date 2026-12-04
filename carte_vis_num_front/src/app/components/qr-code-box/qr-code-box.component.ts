import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-qr-code-box',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="display:inline-flex;flex-direction:column;align-items:center;gap:0.4rem;padding:0.6rem;border:1px solid #e5e7eb;border-radius:10px;background:#fff;">
      <img
        *ngIf="qrImageUrl"
        [src]="qrImageUrl"
        [alt]="'QR code ' + value"
        width="132"
        height="132"
        style="display:block;border-radius:6px;"
      />
      <a
        *ngIf="qrImageUrl"
        [href]="qrImageUrl"
        [download]="fileName + '.png'"
        style="font-size:0.78rem;color:#2563eb;text-decoration:none;"
      >
        Télécharger QR
      </a>
      <app-qr-code-box
  [value]="getPublicUrl(c.slug)"
  [fileName]="'carte-' + c.slug"
/>
    </div>
  `,
})
export class QrCodeBoxComponent implements OnChanges {
  @Input() value = '';
  @Input() fileName = 'qr-carte';

  qrImageUrl = '';

  ngOnChanges(): void {
    const target = this.value.trim();
    if (!target) {
      this.qrImageUrl = '';
      return;
    }
    this.qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(target)}`;
  }
}
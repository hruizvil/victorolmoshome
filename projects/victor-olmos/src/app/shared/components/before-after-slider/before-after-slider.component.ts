import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-before-after-slider',
  standalone: true,
  template: `
    <div class="ba-wrapper">
      <div class="ba-container">
        <!-- AFTER side (full width, underneath) -->
        <div class="ba-after">
          @if (afterSrc()) {
            <img class="ba-img" [src]="afterSrc()" [alt]="afterLabel()">
          }
        </div>
        <!-- BEFORE side (full size, clipped from the right by clip-path) -->
        <div class="ba-before"
             [style.clipPath]="'inset(0 ' + (100 - sliderPos()) + '% 0 0)'">
          @if (beforeSrc()) {
            <img class="ba-img" [src]="beforeSrc()" [alt]="beforeLabel()">
          }
        </div>
        <!-- Divider line + handle -->
        <div class="ba-divider" [style.left.%]="sliderPos()">
          <div class="ba-handle">
            <span class="ba-arrow ba-arrow-left">&#8249;</span>
            <span class="ba-arrow ba-arrow-right">&#8250;</span>
          </div>
        </div>
        <!-- Labels -->
        <span class="ba-label ba-label-left">BEFORE</span>
        <span class="ba-label ba-label-right">AFTER</span>
        <!-- Invisible range input for drag interaction -->
        <input
          class="ba-range"
          type="range"
          min="0"
          max="100"
          [value]="sliderPos()"
          (input)="onSlide($event)"
          aria-label="Before/after comparison slider">
      </div>
      @if (caption()) {
        <p class="ba-caption">{{ caption() }}</p>
      }
    </div>
  `,
  styleUrls: ['./before-after-slider.component.scss']
})
export class BeforeAfterSliderComponent {
  beforeSrc   = input<string>('');
  afterSrc    = input<string>('');
  beforeLabel = input<string>('BEFORE');
  afterLabel  = input<string>('AFTER');
  caption     = input<string>('');

  sliderPos = signal(50);

  onSlide(event: Event) {
    const input = event.target as HTMLInputElement;
    this.sliderPos.set(Number(input.value));
  }
}

import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DataService } from '../../core/services/data.service';
import { LangService } from '../../core/services/lang.service';
import { HomeContent } from '../../core/models/content.model';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { BeforeAfterSliderComponent } from '../../shared/components/before-after-slider/before-after-slider.component';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent, BeforeAfterSliderComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  private dataService = inject(DataService);
  private titleService = inject(Title);
  private metaService = inject(Meta);
  private lang = inject(LangService);

  content = signal<HomeContent | null>(null);

  get schedulingAnnouncement(): string {
    const month = new Date().getMonth() + 1; // 1–12
    const year  = new Date().getFullYear();
    const isEs  = this.lang.current === 'es';

    let season: string;
    let displayYear = year;

    if (month >= 3 && month <= 5) {
      season = isEs ? 'Primavera' : 'Spring';
    } else if (month >= 6 && month <= 8) {
      season = isEs ? 'Verano' : 'Summer';
    } else if (month >= 9 && month <= 11) {
      season = isEs ? 'Otoño' : 'Fall';
    } else {
      season = isEs ? 'Invierno' : 'Winter';
      if (month === 12) displayYear = year + 1;
    }

    return isEs
      ? `Agendando Proyectos para ${season} ${displayYear}`
      : `Now Scheduling ${season} ${displayYear} Projects`;
  }

  ngOnInit() {
    this.titleService.setTitle('Victor Olmos Home Renovations · OC | Kitchen & Bath Remodeling');
    this.metaService.updateTag({
      name: 'description',
      content: "Orange County's trusted residential remodeling company. 20 years of expert kitchen, bathroom, and interior work."
    });
    this.dataService.getHomeContent().subscribe(data => {
      this.content.set(data);
    });
  }
}

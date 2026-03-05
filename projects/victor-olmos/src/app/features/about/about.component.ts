import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DataService } from '../../core/services/data.service';
import { AboutContent } from '../../core/models/content.model';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent implements OnInit {
  private dataService = inject(DataService);
  private titleService = inject(Title);
  private metaService = inject(Meta);

  content = signal<AboutContent | null>(null);

  ngOnInit() {
    this.titleService.setTitle('About Us | Victor Olmos Home Renovations · OC');
    this.metaService.updateTag({
      name: 'description',
      content: 'Learn about Victor Olmos Home Renovations · OC — 20 years of residential remodeling excellence in Orange County.'
    });
    this.dataService.getAboutContent().subscribe(data => this.content.set(data));
  }
}

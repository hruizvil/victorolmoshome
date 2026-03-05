import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DataService } from '../../core/services/data.service';
import { ServicesContent } from '../../core/models/content.model';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonComponent],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss']
})
export class ServicesComponent implements OnInit {
  private dataService = inject(DataService);
  private titleService = inject(Title);
  private metaService = inject(Meta);

  content = signal<ServicesContent | null>(null);

  ngOnInit() {
    this.titleService.setTitle('Remodeling Services | Victor Olmos Home Renovations · OC');
    this.metaService.updateTag({
      name: 'description',
      content: 'Kitchen remodeling, bathroom renovations, interior expansions, structural modifications, window film, and small alterations in Orange County.'
    });
    this.dataService.getServicesContent().subscribe(data => this.content.set(data));
  }
}

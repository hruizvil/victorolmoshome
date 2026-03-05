import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DataService } from '../../core/services/data.service';
import { GalleryContent, GalleryItem } from '../../core/models/content.model';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss']
})
export class GalleryComponent implements OnInit {
  private dataService = inject(DataService);
  private titleService = inject(Title);
  private metaService = inject(Meta);

  content = signal<GalleryContent | null>(null);
  selectedCategory = signal<string>('all');

  filteredItems = computed<GalleryItem[]>(() => {
    const data = this.content();
    if (!data) return [];
    const cat = this.selectedCategory();
    return cat === 'all' ? data.items : data.items.filter(i => i.category === cat);
  });

  ngOnInit() {
    this.titleService.setTitle('Project Gallery | Victor Olmos Home Renovations · OC');
    this.metaService.updateTag({
      name: 'description',
      content: 'Browse our portfolio of kitchen, bathroom, interior, and structural remodeling projects across Orange County.'
    });
    this.dataService.getGalleryContent().subscribe(data => this.content.set(data));
  }

  selectCategory(catId: string) {
    this.selectedCategory.set(catId);
  }

  hideImg(e: Event) {
    (e.target as HTMLImageElement).style.display = 'none';
  }
}

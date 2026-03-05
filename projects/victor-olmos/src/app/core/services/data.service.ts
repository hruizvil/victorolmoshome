import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { NavigationData } from '../models/navigation.model';
import { HomeContent, ServicesContent, GalleryContent, AboutContent } from '../models/content.model';
import { LangService } from './lang.service';

@Injectable({ providedIn: 'root' })
export class DataService {
  private http = inject(HttpClient);
  private lang = inject(LangService);

  private get dataPath() { return `assets/data/${this.lang.current}`; }

  getNavigationData(): Observable<NavigationData> {
    return this.http.get<NavigationData>(`${this.dataPath}/navigation.json`);
  }

  getHomeContent(): Observable<HomeContent> {
    return this.http.get<HomeContent>(`${this.dataPath}/home-content.json`);
  }

  getServicesContent(): Observable<ServicesContent> {
    return this.http.get<ServicesContent>(`${this.dataPath}/services-content.json`);
  }

  getGalleryContent(): Observable<GalleryContent> {
    return this.http.get<GalleryContent>(`${this.dataPath}/gallery-content.json`);
  }

  getAboutContent(): Observable<AboutContent> {
    return this.http.get<AboutContent>(`${this.dataPath}/about-content.json`);
  }
}

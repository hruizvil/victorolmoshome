import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LangService } from '../../../core/services/lang.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  lang = inject(LangService);
  readonly currentYear = new Date().getFullYear();

  private readonly links = {
    en: [
      { label: 'Home',     route: '/'        },
      { label: 'Services', route: '/services' },
      { label: 'Gallery',  route: '/gallery'  },
      { label: 'About Us', route: '/about'    },
      { label: 'Contact',  route: '/contact'  },
    ],
    es: [
      { label: 'Inicio',    route: '/'        },
      { label: 'Servicios', route: '/services' },
      { label: 'Galería',   route: '/gallery'  },
      { label: 'Nosotros',  route: '/about'    },
      { label: 'Contacto',  route: '/contact'  },
    ]
  };

  get quickLinks() { return this.links[this.lang.current]; }
}

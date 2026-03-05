import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class ContactService {
  submit(data: unknown): Observable<{ success: boolean }> {
    console.log('Contact form submitted:', data);
    return of({ success: true }).pipe(delay(1500));
  }
}

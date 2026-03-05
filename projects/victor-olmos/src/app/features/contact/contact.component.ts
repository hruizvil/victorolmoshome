import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContactService } from '../../core/services/contact.service';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent implements OnInit {
  private fb = inject(FormBuilder);
  private contactService = inject(ContactService);
  private titleService = inject(Title);
  private metaService = inject(Meta);

  isSubmitting = signal(false);
  submitSuccess = signal(false);
  submitError = signal(false);

  readonly serviceOptions = [
    { value: 'kitchen',      label: 'Kitchen Remodeling'           },
    { value: 'bathroom',     label: 'Bathroom Remodeling'          },
    { value: 'interior',     label: 'Interior Expansions'          },
    { value: 'structural',   label: 'Structural Modifications'     },
    { value: 'window-film',  label: 'Window Film Installation'     },
    { value: 'alterations',  label: 'Small Alterations & Finishing'},
    { value: 'multiple',     label: 'Multiple Services'            },
    { value: 'other',        label: 'Other / Not Sure'             },
  ];

  readonly timelineOptions = [
    { value: 'asap',     label: 'As soon as possible'        },
    { value: '1-3',      label: '1 – 3 months'               },
    { value: '3-6',      label: '3 – 6 months'               },
    { value: '6-12',     label: '6 – 12 months'              },
    { value: 'planning', label: 'Just planning / exploring'  },
  ];

  contactForm!: FormGroup;

  ngOnInit() {
    this.titleService.setTitle('Contact Us | Victor Olmos Home Renovations · OC');
    this.metaService.updateTag({
      name: 'description',
      content: 'Get a free estimate from Victor Olmos Home Renovations · OC. We serve all of Orange County — call (714) 555-0192 or fill out our form.'
    });

    this.contactForm = this.fb.group({
      name:               ['', [Validators.required, Validators.minLength(2)]],
      phone:              ['', [Validators.required, Validators.pattern(/^[\d\s\-\(\)\+]{7,20}$/)]],
      email:              ['', [Validators.required, Validators.email]],
      service:            ['', Validators.required],
      projectDescription: ['', [Validators.required, Validators.minLength(20)]],
      preferredContact:   ['phone', Validators.required],
      timeline:           ['', Validators.required],
    });
  }

  isFieldInvalid(field: string): boolean {
    const control = this.contactForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  onSubmit() {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.submitError.set(false);

    this.contactService.submit(this.contactForm.value).subscribe({
      next: (response) => {
        this.isSubmitting.set(false);
        if (response.success) {
          this.submitSuccess.set(true);
          this.contactForm.reset({ preferredContact: 'phone' });
        } else {
          this.submitError.set(true);
        }
      },
      error: () => {
        this.isSubmitting.set(false);
        this.submitError.set(true);
      }
    });
  }
}

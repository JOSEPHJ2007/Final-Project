import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  contactName = '';
  contactEmail = '';
  contactMessage = '';
  formSubmitted = false;
  showSuccessMessage = false;

  submitContactForm(form: NgForm): void {
    this.formSubmitted = true;
    this.showSuccessMessage = false;

    if (form.valid) {
      this.showSuccessMessage = true;
      this.formSubmitted = false;
      form.resetForm();
    }
  }
}

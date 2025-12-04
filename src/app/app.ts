import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InvoiceComponent } from './components/invoice/invoice';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [InvoiceComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('2-invoice-app');
}

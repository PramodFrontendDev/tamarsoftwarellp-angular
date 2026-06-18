import { Component } from '@angular/core';

@Component({
  selector: 'app-industries',
  standalone: true,
  templateUrl: './industries.html',
  styleUrl: './industries.scss'
})
export class Industries {
  readonly base = 'https://pramodfrontenddev.github.io/tamarsoftware2/images/';
  readonly svc = this.base + 'services/';

  industries = [
    {
      name: 'Healthcare',
      img: this.base + 'health-care.png',
      points: ['Hospital Management Systems', 'Telemedicine Platforms', 'EMR / EHR Solutions'],
    },
    {
      name: 'Finance',
      img: this.base + 'banking.png',
      points: ['Banking Applications', 'Loan Management Systems', 'Payment Gateways'],
    },
    {
      name: 'Telecom',
      img: this.svc + 'telecom-communication.jpg',
      points: ['OSS/BSS Platforms', 'Network Monitoring', 'Subscriber Management'],
    },
    {
      name: 'Logistics',
      img: this.svc + 'logistic-warehouse.jpg',
      points: ['Warehouse Management', 'Fleet Tracking', 'Supply Chain Systems'],
    },
    {
      name: 'Education',
      img: this.svc + 'education.jpg',
      points: ['LMS Platforms', 'Online Examinations', 'Student Portals'],
    },
    {
      name: 'Manufacturing',
      img: this.svc + 'manufacturing.jpg',
      points: ['ERP Solutions', 'Production Tracking', 'Factory Automation'],
    },
  ];
}

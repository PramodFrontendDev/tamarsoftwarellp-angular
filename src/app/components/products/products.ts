import { Component, CUSTOM_ELEMENTS_SCHEMA, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],

  imports: [RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})

// // project.model.ts
// export interface Project {
//   title: string;
//   description: string;
//   imageUrl: string;
// }

export class Products {
  readonly base = 'https://pramodfrontenddev.github.io/tamarsoftware2/images/';
  // @Input() project!: Project;
  projects = [
    {
      tag: 'Healthcare IT',
      title: 'Online OPD Patient Portal',
      desc: 'Built for NaturalMinds Digital Systems LLP, this healthcare portal streamlines OPD registrations, doctor scheduling, and digital prescriptions with seamless patient-clinic communication.',
      points: ['Real-time doctor availability scheduler', 'Integrated video consultation & prescription tool', 'HIPAA-compliant encrypted patient records'],
      metric: '35%', metricLabel: 'Reduction in patient check-in & waiting times',
      img: this.base + 'opd.png',
    },
    {
      tag: 'Manufacturing & ERP',
      title: 'Horse & Saddle ERP Optimizer',
      desc: 'A smart ERP and manufacturing execution system for leather goods manufacturers, tracking raw materials, craftsmanship steps, quality inspection, and shipping in real-time.',
      points: ['Automated inventory tracking & reorder triggers', 'Craftsmanship stage monitoring with barcode scanning', 'Real-time shipping dashboard and client portal'],
      metric: '42%', metricLabel: 'Increase in production workflow visibility',
      img: this.base + 'horse-saddle.png',
    },
    {
      tag: 'IoT & Smart City',
      title: 'Automated Smart Waste Management',
      desc: 'An IoT-enabled waste monitoring system with real-time fill-level sensors transmitting garbage status to a cloud-based logistics map, optimising fuel usage and bin clearings.',
      points: ['Ultrasonic fill-level sensor integrations (LoRaWAN)', 'Smart route optimization for garbage trucks', 'Low-battery and fire warning safety notifications'],
      metric: '28%', metricLabel: 'Reduction in logistics fuel consumption & carbon footprint',
      img: this.base + 'smart-dustbin.png',
    },
    {
      tag: 'Artificial Intelligence',
      title: 'Cognitive Conversational AI Bot',
      desc: 'A neural-powered customer support chatbot that parses complex user intents, executes backend API lookups, and resolves standard queries instantly without human agent intervention.',
      points: ['RAG-based domain knowledge ingestion', 'Omnichannel deployment (WhatsApp, Slack, Web Widget)', 'Seamless live-agent handoff protocol'],
      metric: '74%', metricLabel: 'Queries fully automated and resolved on first contact',
      img: this.base + 'ai-boat.png',
    },
    {
      tag: 'E-Commerce & Events',
      title: 'Venue Booking — Madnue Solutions',
      desc: 'Launched for Madnue in 2020, this booking platform simplifies discovering and booking banquet halls, conference spaces, and wedding venues with calendar bookings and payment gateway support.',
      points: ['Filter-rich venue catalog by price, location, size', 'Instant calendar sync and reservation management', 'Integrated secure payment links (Razorpay, Stripe)'],
      metric: '120K+', metricLabel: 'Registered active users and venue hosts',
      img: this.base + 'venue-booking.png',
    },
    {
      tag: 'Business Intelligence',
      title: 'Power BI Dashboard & Analytics',
      desc: 'A sophisticated BI dashboard integrated with custom PowerApps, delivering real-time actionable insights to management from sales data, support tickets, and employee performance logs.',
      points: ['Interactive drill-down graphs & visual reports', 'Automated database pipelines (SQL Server & Azure)', 'Custom dashboard settings per management level'],
      metric: '98%', metricLabel: 'Accuracy in weekly revenue prediction modeling',
      img: this.base + 'dashboard.png',
    },
  ];
}

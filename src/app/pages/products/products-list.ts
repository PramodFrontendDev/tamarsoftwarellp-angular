import { Component } from "@angular/core";
import { Footer } from "../../components/footer/footer";
import { Navbar } from "../../components/navbar/navbar";
import { InnerHero } from "../../components/inner-hero/inner-hero";

@Component({
    selector: "app-products",
    standalone: true,
    imports: [Footer, Navbar, InnerHero],
    templateUrl: './products-list.html',
    styleUrl: './products-list.scss'
})

export class ProductsList{
    items = [
        {
            category: "Healthcare IT",
            title: "Online OPD Patient Portal",
            description: "Built for NaturalMinds Digital Systems LLP, this state-of-the-art healthcare portal streamlines OPD registrations, doctor scheduling, and digital prescriptions. It enables seamless communication between patients and clinics while keeping patient data strictly secure.",
            points: ['Real-time doctor availability scheduler', 'Integrated video consultation & prescription tool', 'HIPAA-compliant encrypted patient records'],
            metric: '35% Reduction', metricLabel: 'in patient check-in & waiting times',
            img: 'assets/images/opd.png',
        },
        {
            category: "Manufacturing & ERP",
            title: "Horse & Saddle ERP Optimizer",
            description: "A smart enterprise resource planning and manufacturing execution system tailored for leather goods manufacturers. It tracks raw material procurement, craftsmanship steps, quality inspection, and shipping timelines in real-time.",
            points: ['Automated inventory tracking & reorder triggers', 'Craftsmanship stage monitoring with barcode scanning', 'Real-time shipping dashboard and client portal'],
            metric: '42% Increase', metricLabel: 'In production workflow visibility',
            img: 'assets/images/horse-saddle.png',
        },
        {
            category: "IoT & Smart City",
            title: "Automated Smart Waste Management",
            description: "An IoT-enabled waste monitoring system designed to optimize municipal waste collection. Real-time fill-level sensors inside custom smart dustbins transmit garbage status to a cloud-based logistics map, optimizing fuel usage and bin clearings.",
            points: ['Ultrasonic fill-level sensor integrations (LoRaWAN)', 'Smart route optimization for garbage trucks', 'Low-battery and fire warning safety notifications'],
            metric: '42% Reduction', metricLabel: 'In logistics fuel consumption & carbon footprint',
            img: 'assets/images/smart-dustbin.png',
        },

        {
            category: "Artificial Intelligence",
            title: "Cognitive Conversational AI Bot",
            description: "Our advanced, neural-powered customer support chatbot. It parses complex user intents, executes backend API lookups (like shipping or billing queries), and resolves standard customer queries instantly without needing human agent intervention.",
            points: ['RAG-based domain knowledge ingestion', 'Omnichannel deployment (WhatsApp, Slack, Web Widget)', 'Seamless live-agent handoff protocol'],
            metric: '42% Queries', metricLabel: 'Fully automated and resolved on first contact',
            img: 'assets/images/ai-boat.png',
        },
        {
            category: "E-Commerce & Events",
            title: "Venue Booking - Madnue Solutions",
            description: "Launched for Madnue in 2020, this booking platform simplifies the process of discovering and booking banquet halls, conference spaces, and wedding venues. Features include high-quality image carousels, payment gateway support, and interactive calendar bookings.",
            points: ['Filter-rich venue catalog based on price, location, size', 'Instant calendar sync and reservation management', 'Integrated secure payment links (Razorpay, Stripe)'],
            metric: '120K+ Users', metricLabel: 'Registered active users and venue hosts',
            img: 'assets/images/venue-booking.png',
        },
        {
            category: "Business Intelligence",
            title: "Power BI Dashboard & Analytics",
            description: "A sophisticated business intelligence dashboard integrated with custom PowerApps. It parses sales data, customer support tickets, and employee performance logs, delivering real-time actionable insights to management.",
            points: ['Interactive drill-down graphs & visual reports', 'Automated database pipelines (SQL Server & Azure)', 'Custom dashboard settings per management level'],
            metric: '98% Accuracy', metricLabel: 'In weekly revenue prediction modeling',
            img: 'assets/images/dashboard.png',
        }
    ]
}
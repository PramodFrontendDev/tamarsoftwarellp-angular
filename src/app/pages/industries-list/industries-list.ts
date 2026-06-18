import { Component } from "@angular/core";
import { Navbar } from "../../components/navbar/navbar";
// import { Hero } from "../../components/hero/hero";
import { Footer } from "../../components/footer/footer";
import { InnerHero } from "../../components/inner-hero/inner-hero";
import { SafeHtml, DomSanitizer } from "@angular/platform-browser";

@Component({
    selector: 'app-industries-list',
    imports: [Navbar, InnerHero, Footer],
    standalone: true,
    templateUrl: './industries-list.html',
    styleUrl: './industries-list.scss'
})

export class IndustriesList {
    industries: {
        title: string;
        description: string,
        features: string[],
        icon: SafeHtml
    }[];
    constructor(private sanitizer: DomSanitizer) {

        this.industries = [
            {
                title: 'Finance & Banking',
                description: 'Tamar Software provides exceptional finance software solutions that empower businesses to drive efficiency and growth. With expert developers in the team crafting customized solutions, we foster streamlined operations, reduced cost, and improved data accuracy.',
                features: ['Increased efficiency', 'Improved data accuracy', 'Reduced cost', 'Improved decision-making'],
                icon: this.sanitizer.bypassSecurityTrustHtml(`
                    <svg fill="#5b8cf7" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" stroke="#5b8cf7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-landmark h-6 w-6"><line x1="3" x2="21" y1="22" y2="22"></line><line x1="6" x2="6" y1="18" y2="11"></line><line x1="10" x2="10" y1="18" y2="11"></line><line x1="14" x2="14" y1="18" y2="11"></line><line x1="18" x2="18" y1="18" y2="11"></line><polygon points="12 2 20 7 4 7"></polygon></svg>
                `),
            },
            {
                title: 'Healthcare',
                description: 'Tamar Software specializes in offering exceptional services for software development for healthcare. We provide innovative software solutions for healthcare that improve patient outcomes and improve overall efficiency.',
                features: ['Increased patient satisfaction', 'Improve treatment adherence', 'Reduced readmissions', 'Streamline administrative processes'],
                icon: this.sanitizer.bypassSecurityTrustHtml(`
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5b8cf7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-heart h-6 w-6"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
                `),
            },
            {
                title: 'Infrastructure & Construction',
                description: 'Our Cloud Infrastructure Management Software Solutions ensure on-time delivery and boost management. The suite of tools ensures easy management.',
                features: ['Property Portals', 'Virtual Tours', 'CRM for Agents', 'Tenant Management'],
                icon: this.sanitizer.bypassSecurityTrustHtml(`
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5b8cf7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-building2 h-6 w-6"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path><path d="M10 6h4"></path><path d="M10 10h4"></path><path d="M10 14h4"></path><path d="M10 18h4"></path></svg>
                `),
            },
            {
                title: 'Retail & E-commerce',
                description: 'End-to-end retail solutions from online stores to inventory management and customer analytics.',
                features: ['E-commerce Platforms', 'POS Systems', 'Inventory Management', 'Customer Analytics'],
                icon: this.sanitizer.bypassSecurityTrustHtml(`
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5b8cf7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-bag h-6 w-6"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><path d="M3 6h18"></path><path d="M16 10a4 4 0 0 1-8 0"></path></svg>    
                `)
            },
            {
                title: 'Education',
                description: 'EdTech solutions including learning management systems, virtual classrooms, and educational apps.',
                features: ['LMS Platforms', 'Virtual Classrooms', 'Student Portals', 'Assessment Tools'],
                icon: this.sanitizer.bypassSecurityTrustHtml(`
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5b8cf7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-graduation-cap h-6 w-6"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path><path d="M22 10v6"></path><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path></svg>    
                `)
            },
            {
                title: 'Manufacturing',
                description: 'Industry 4.0 solutions for smart manufacturing, supply chain optimization, and IoT integration.',
                features: ['IoT Integration', 'Supply Chain', 'Quality Control', 'Predictive Maintenance'],
                icon: this.sanitizer.bypassSecurityTrustHtml(`
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5b8cf7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-factory h-6 w-6"><path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"></path><path d="M17 18h1"></path><path d="M12 18h1"></path><path d="M7 18h1"></path></svg>    
                `)
            },
             {
                title: 'Professional Services',
                description: 'Custom solutions for consulting firms, legal practices, and professional service organizations.',
                features: ['CRM Systems', 'Project Management', 'Document Automation', 'Client Portals'],
                icon: this.sanitizer.bypassSecurityTrustHtml(`
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5b8cf7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-briefcase h-6 w-6"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path><rect width="20" height="14" x="2" y="6" rx="2"></rect></svg>
                `)
            },
            {
                title: 'Travel & Hospitality',
                description: 'Digital experiences for travel agencies, hotels, restaurants, and tourism businesses.',
                features: ['Booking Systems', 'Guest Management', 'Loyalty Programs', 'Mobile Apps'],
                icon: this.sanitizer.bypassSecurityTrustHtml(`
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#5b8cf7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plane h-6 w-6"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"></path></svg>    
                `)
            },
            {
                title: 'Real Estate',
                description: 'PropTech solutions for property developers, agencies, and real estate management companies.',
                features: ['Property Portals', 'Virtual Tours', 'CRM for Agents', 'Tenant Management'],
                icon: this.sanitizer.bypassSecurityTrustHtml(`
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                        stroke="#5b8cf7" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                        class="lucide lucide-building2 h-6 w-6">
                        <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"></path>
                        <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path>
                        <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path>
                        <path d="M10 6h4"></path>
                        <path d="M10 10h4"></path>
                        <path d="M10 14h4"></path>
                        <path d="M10 18h4"></path>
                    </svg>
                `)
            }

        ];
    }
}
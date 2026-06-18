import { Component,  ElementRef,
  QueryList,
  ViewChildren,
  AfterViewInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';



export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
  tags: string[];
  accentColor: string;
}


@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.scss'
})
export class Services  {
  readonly baseUrl = 'https://pramodfrontenddev.github.io/tamarsoftware2/images/services/';
// activeIndex = 0;
 services: Service[] = [
    {
      id: 1,
      icon: 'assets/images/ai-consulting.png',
      title: 'Expert AI Consulting & Solutions',
      description:
        'Your search for a reliable AI services company ends with Tamar Software. We pride ourselves in being one of the leading AI service providers committed to helping businesses leverage the potential of artificial intelligence. Our team of expert AI consultants and developers can create customised solutions to transform your business with actionable data.',
      tags: ['Generative AI', 'Intelligent Automation', 'AI / ML Ops', 'Computer Vision', 'Data Analytics', 'Data visualization', 'Augmented/virtual reality', 'Natural language processing'],
      accentColor: '#63B3ED'
    },
    {
      id: 2,
      icon: 'assets/images/software-development.png',
      title: 'Software Consulting & Development',
      description:
        'Tamar Software specialises in creating bespoke custom software solutions to meet the unique requirements of every business. Being a leading custom software development company, we clearly apprehend the challenges faced with off-the-shelf software as it might not be aligned with your specific requirements. Hence, our customised software development services ensure developing solutions to enhance efficiency, optimise operation and drive innovation.',
      tags: ['Product Architecture & System Design', 'Web & Enterprise Application Development', 'API & Microservices Architecture', 'Cloud-Native Development', 'Performance & Security Optimization'],
      accentColor: '#9A75EA'
    },
    {
      id: 4,
      icon: 'assets/images/it-consulting.png',
      title: 'Elevate Your Business Expert IT Consulting',
      description:
        'Our search for a reliable IT consultant company ends with Tamar Software. We take pride in providing exceptional IT consulting services to businesses. We specialise in customising IT services to help businesses thrive in today’s digital age. Being one of the leading IT consulting companies in Noida India, we apprehend the unique challenges faced by businesses. We aim to help small businesses by delivering innovative solutions that help them to streamline operations, boost productivity and enhance security.',
      tags: ['IT Strategy & Planning', 'IT Budgeting', 'Security Risk Assessments', 'Cloud & Data Migration Services'],
      accentColor: '#F6AD55'
    },
    {
      id: 3,
      icon: 'assets/images/managed-it-services.png',
      title: 'Managed IT Services',
      description:
        'Tamar Software aims to become the best choice when it comes to looking for managed IT services for small businesses. At Tamar Software, we ensure seamless operation across different technology platforms. Being a leading IT management service provider, we have the efficacy to handle everything from rapid troubleshooting and resolution to proactive maintenance and monitoring.',
      tags: ['Product Testing and Bug Fixing', 'IT Help Desk Services', 'Application Support & Maintenance Services', 'Website Maintenance Services', 'Security management & enhancement'],
      accentColor: '#48D29E'
    },
    {
      id: 5,
      icon: 'assets/images/qa-testing.png',
      title: 'Testing & QA Services',
      description:
        'The quality of a product determines the reputation and responsibility of an organisation. At Tamar Software, we provide comprehensive testing and QA services to ensure that your software meets the highest quality of performance, functionality, and quality. With a group of experts specialising in software, application, and mobile testing services, we aim to identify vulnerabilities, enhance user satisfaction, and improve functionality.',
      tags: ['Performance Testing', 'Functional Testing', 'Mobile Testing', 'Automation Testing', 'Manual testing', 'QA outsourcing'],
      accentColor: '#48D29E'
    },
    {
      id: 6,
      icon: 'assets/images/rpa-development.png',
      title: 'Top RPA Development Company- Expert RPA Solutions',
      description:
        'Tamar Software specializes in providing cutting-edge robotic process automation solutions that are designed to streamline business operations and enhance efficiency. Being a leading RPA development company, we strive to provide comprehensive RPA development services customized to meet the unique requirements of various industries.',
      tags: ['RPA Consulting and Strategy', 'AI Virtual Assistant Development', 'Bot Implementation Services', 'RPA Maintenance and Support'],
      accentColor: '#48D29E'
    },
    {
      id: 7,
      icon: 'assets/images/cybersecurity.png',
      title: 'Experts Offering Cybersecurity Services',
      description:
        'Today we are living in a digital age where businesses are constantly at the risk of cyber threats, which can greatly compromise their sensitive data and disrupt daily operations. At Tamar Software, we comprehend the need for robust cybersecurity software solutions that are customized to address the unique challenges of organizations. The team of cyber security professionals brings their knowledge and experience in using cutting-edge technology to deliver solutions that protect against advanced cyber attack attacks.',
      tags: ['Cloud Migration Services', 'Cloud Infrastructure Management', 'Cloud Security Services', 'Cloud Cost Optimization'],
      accentColor: '#48D29E'
    }
    
  ];

  readonly HEADER_HEIGHT = 80;
  readonly CARD_STACK_OFFSET = 70;

  getStickyTop(index: number): string {
    return `${this.HEADER_HEIGHT + index * this.CARD_STACK_OFFSET}px`;
  }

  getZIndex(index: number): number {
    return index + 1;
  }
}

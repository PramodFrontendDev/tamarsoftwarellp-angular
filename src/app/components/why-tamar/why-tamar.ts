// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-why-tamar',
//   standalone: true,
//   templateUrl: './why-tamar.html',
//   styleUrl: './why-tamar.scss'
// })
// export class WhyTamar {
//   reasons = [
//     {
//       icon: '⚡',
//       title: 'Rapid Delivery',
//       desc: 'Agile methodology with milestone-driven timelines — we ship ahead of schedule.'
//     },
//     {
//       icon: '👥',
//       title: 'Dedicated Expert Teams',
//       desc: 'Senior engineers embedded into your project — not rotating junior staff.'
//     },
//     {
//       icon: '📊',
//       title: 'Full Transparency',
//       desc: 'Real-time dashboards, weekly reports, and open communication at every stage.'
//     },
//     {
//       icon: '💡',
//       title: 'Affordable Value',
//       desc: 'World-class quality at competitive India-based pricing — no compromise.'
//     },
//   ];
// }



import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-why-tamar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './why-tamar.html',
  styleUrls: ['./why-tamar.scss']
})
export class WhyTamarComponent {

  activeIndex = 0;

  items = [
    {
      title: 'Rapid Delivery',
      description:
        'Agile methodology with milestone-driven timelines.',
      image:
        'assets/images/rapid-delivery.jpg'
    },
    {
      title: 'Dedicated Expert Teams',
      description:
        'Senior engineers embedded into your project.',
      image:
        'assets/images/dedicated-teams.jpg'
    },
    {
      title: 'Full Transparency',
      description:
        'Weekly reports and real-time dashboards.',
      image:
        'assets/images/full-transparancy.jpg'
    },
    {
      title: 'Affordable Value',
      description:
        'Enterprise quality at competitive pricing.',
      image:
        'assets/images/affordable-value.jpg'
    }
  ];

  setActive(index: number) {
    this.activeIndex = index;
  }
}
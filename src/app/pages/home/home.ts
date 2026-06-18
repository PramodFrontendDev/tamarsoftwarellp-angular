import { Component } from '@angular/core';
import { Navbar }     from '../../components/navbar/navbar';
import { Hero }       from '../../components/hero/hero';
import { Stats }      from '../../components/stats/stats';
import { Services }   from '../../components/services/services';
import { Products }   from '../../components/products/products';

import { Industries } from '../../components/industries/industries';
import { Footer }     from '../../components/footer/footer';
import { WhyTamarComponent } from '../../components/why-tamar/why-tamar';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, Navbar, Hero, Stats, Services, Products, WhyTamarComponent, Industries, Footer],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {}

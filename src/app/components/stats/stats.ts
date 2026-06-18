

import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the ScrollTrigger plugin with GSAP
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [],
  templateUrl: './stats.html',
  styleUrls: ['./stats.scss']
})
export class Stats implements AfterViewInit, OnDestroy {
  // Use ViewChild to fetch element native bindings safely instead of document.querySelector
  @ViewChild('scrollContainer', { static: true }) scrollContainer!: ElementRef<HTMLDivElement>;
  @ViewChild('pinWrap', { static: true }) pinWrap!: ElementRef<HTMLDivElement>;

  private scrollTween?: gsap.core.Tween;

  constructor() { }

  ngAfterViewInit(): void {
     setTimeout(() => {
      this.initHorizontalScroll();
    }, 0);
  }

  initHorizontalScroll(): void {

    this.scrollTween?.scrollTrigger?.kill();
    this.scrollTween?.kill();

    const container = this.scrollContainer.nativeElement;
    const pinWrap = this.pinWrap.nativeElement;

    const getHorizontalScrollLength = () =>
      pinWrap.scrollWidth - window.innerWidth;

    this.scrollTween = gsap.to(pinWrap, {
      x: () => -getHorizontalScrollLength(),
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        pin: true,
        scrub: true,
        anticipatePin: 1,
        start: 'top top',
        end: () => "+=" + getHorizontalScrollLength(),
        invalidateOnRefresh: true,
        markers: true
      }
    });

    ScrollTrigger.refresh();
  }

  ngOnDestroy(): void {
    // Crucial clean-up stage for Single Page Applications (SPA)
    if (this.scrollTween) {
      this.scrollTween.scrollTrigger?.kill();
      this.scrollTween.kill();
    }
    ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  }
}


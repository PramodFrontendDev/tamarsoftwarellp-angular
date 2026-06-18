import { Component, Input } from "@angular/core";

@Component({
    selector: 'inner-hero',
    standalone: true,
    templateUrl:'./inner-hero.html',
    styleUrl: './inner-hero.scss'
})

export class InnerHero{
    @Input() title = '';
    @Input() description = '';
    @Input() breadcrumb = '';
}

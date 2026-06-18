import { Component } from "@angular/core";
import { Navbar } from "../../components/navbar/navbar";
import { Footer } from "../../components/footer/footer";
import { InnerHero } from "../../components/inner-hero/inner-hero";

@Component({
    selector: 'app-about',
    standalone: true,
    imports: [Navbar, Footer, InnerHero],
    templateUrl: './about.html',
    styleUrl: './about.scss'
})

export class About {}
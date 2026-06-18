import { Component } from "@angular/core";
import { Navbar } from "../../components/navbar/navbar";
import { Footer } from "../../components/footer/footer";
import { InnerHero } from "../../components/inner-hero/inner-hero";

@Component({
	selector: 'app-contact',
	standalone: true,
	imports: [Navbar, InnerHero, Footer],
	templateUrl: './contact.html',
	styleUrl: './contact.scss'
})
export class Contact {}


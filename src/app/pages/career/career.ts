import { Component } from "@angular/core";
import { Navbar } from "../../components/navbar/navbar";
import { Footer } from "../../components/footer/footer";
import { InnerHero } from "../../components/inner-hero/inner-hero";

interface Job {
	id: number;
	title: string;
	location?: string;
	type?: string;
	description?: string;
}

@Component({
	selector: 'app-career',
	standalone: true,
	imports: [Navbar, InnerHero, Footer],
	templateUrl: './career.html',
	styleUrl: './career.scss'
})
export class Career {
	jobs: Job[] = [
		{ id: 1, title: 'Frontend Engineer', location: 'Remote', type: 'Full-time', description: 'Build and maintain Angular applications.' },
		{ id: 2, title: 'Backend Engineer', location: 'Hybrid', type: 'Full-time', description: 'Design scalable APIs and services.' }
	];

	apply(job: Job) {
		// placeholder for apply action — integrate with form or external ATS
		console.log('Apply clicked for', job.title);
	}
}


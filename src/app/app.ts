import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TestimonialCard } from '../shared/components/testimonial-card/testimonial-card';
import { BlogCard } from '../shared/components/blog-card/blog-card';
import { ProfileCard } from '../shared/components/profile-card/profile-card';
import { PricingSectionSingle } from '../shared/components/pricing-section-single/pricing-section-single';

@Component({
	imports: [RouterOutlet, TestimonialCard, BlogCard, ProfileCard,PricingSectionSingle],
	selector: 'app-root',
	styleUrl: './app.css',
	templateUrl: './app.html',
})
export class App {
	protected readonly title = signal('gfe-marketing-angular');
}

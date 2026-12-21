import { Component } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { CardModule } from 'primeng/card';

@Component({
	imports: [AvatarModule, CardModule],
	selector: 'testimonial-card',
	styleUrl: './testimonial-card.css',
	templateUrl: './testimonial-card.html',
})
export class TestimonialCard {}

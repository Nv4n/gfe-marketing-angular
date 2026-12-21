import { Component } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { CardModule } from 'primeng/card';
import { ɵEmptyOutletComponent } from '@angular/router';

@Component({
	imports: [AvatarModule, CardModule, ɵEmptyOutletComponent],
	selector: 'testimonial-card',
	styleUrl: './testimonial-card.css',
	templateUrl: './testimonial-card.html',
})
export class TestimonialCard {}

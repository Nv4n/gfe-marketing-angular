import { Component } from '@angular/core';
import { LucideArrowRight } from '@lucide/angular';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';

@Component({
	imports: [CardModule, TagModule,ButtonModule,LucideArrowRight ],
	selector: 'blog-card',
	styleUrl: './blog-card.css',
	templateUrl: './blog-card.html',
})
export class BlogCard {}

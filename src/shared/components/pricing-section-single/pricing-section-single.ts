import { Component, input } from '@angular/core';
import { LucideCheck } from '@lucide/angular';
import { DEFAULT_BUTTON_STYLES } from '@shared/styles/button-styles';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { CheckIcon } from './check-icon/check-icon';

@Component({
	imports: [CardModule, ButtonModule, LucideCheck, TagModule, CheckIcon],
	selector: 'pricing-section-single',
	styleUrl: './pricing-section-single.css',
	templateUrl: './pricing-section-single.html',
})
export class PricingSectionSingle {
	featureList = input([
		'128 available credits for all images',
		'Up to 3 users',
		'24 hour response time',
		'Advanced analytics',
	]);
	btnStyles = DEFAULT_BUTTON_STYLES;
}

import { Component, input, signal } from '@angular/core';
import { PIcon } from '@primeicons/angular';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DEFAULT_BUTTON_STYLES, ICON_ONLY_BUTTON_STYLES } from '@shared/styles/button-styles';

interface Icon {
	icon: string;
	label: string;
	url: string;
}

@Component({
	imports: [CardModule, AvatarModule, ButtonModule, PIcon],
	selector: 'profile-card',
	styleUrl: './profile-card.css',
	templateUrl: './profile-card.html',
})
export class ProfileCard {
	iconSize = signal('20');
	icons = input<Icon[]>([
		{
			icon: 'github',
			label: 'Github',
			url: '#',
		},
		{
			icon: 'linkedin',
			label: 'Linkedin',
			url: '#',
		},
		{
			icon: 'instagram',
			label: 'Instagram',
			url: '#',
		},
		{
			icon: 'twitter',
			label: 'X',
			url: '#',
		},
	]);

	iconOnlyStyles = signal(ICON_ONLY_BUTTON_STYLES);
	btnStyles = signal(DEFAULT_BUTTON_STYLES);
}

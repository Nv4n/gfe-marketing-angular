import { Component, signal } from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { Github } from '@primeicons/angular/github';
import { Instagram, Linkedin, Twitter } from '@primeicons/angular';

@Component({
	imports: [CardModule, AvatarModule, ButtonModule, Github, Instagram, Linkedin, Twitter],
	selector: 'profile-card',
	styleUrl: './profile-card.css',
	templateUrl: './profile-card.html',
})
export class ProfileCard {
	iconSize = signal('20');
}

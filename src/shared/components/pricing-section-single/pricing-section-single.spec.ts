import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PricingSectionSingle } from './pricing-section-single';

describe('PricingSectionSingle', () => {
	let component: PricingSectionSingle;
	let fixture: ComponentFixture<PricingSectionSingle>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [PricingSectionSingle],
		}).compileComponents();

		fixture = TestBed.createComponent(PricingSectionSingle);
		component = fixture.componentInstance;
		await fixture.whenStable();
	});

	it('should create', () => {
		expect(component).toBeTruthy();
	});
});

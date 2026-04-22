import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FotoComponent } from './fotos';

describe('FotoComponent', () => {
  let component: FotoComponent;
  let fixture: ComponentFixture<FotoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FotoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FotoComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

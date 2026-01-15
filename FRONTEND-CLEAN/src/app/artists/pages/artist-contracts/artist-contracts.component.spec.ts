import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArtistContractsComponent } from './artist-contracts.component';

describe('ArtistContractsComponent', () => {
  let component: ArtistContractsComponent;
  let fixture: ComponentFixture<ArtistContractsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ArtistContractsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ArtistContractsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

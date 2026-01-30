import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SingleViewPage } from './single-view-page';

describe('SingleViewPage', () => {
  let component: SingleViewPage;
  let fixture: ComponentFixture<SingleViewPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SingleViewPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SingleViewPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

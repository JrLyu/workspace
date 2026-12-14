import { TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  it('shows the workspace navigation and switches the color scheme', async () => {
    await TestBed.configureTestingModule({
      declarations: [AppComponent],
      imports: [RouterModule.forRoot([])]
    }).compileComponents();
    spyOn(Storage.prototype, 'getItem').and.returnValue('default');
    const save = spyOn(Storage.prototype, 'setItem');
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('nav')?.textContent).toContain('Workspace');
    root.querySelector('button')!.click();
    fixture.detectChanges();
    expect(root.classList.contains('dark')).toBeTrue();
    expect(save).toHaveBeenCalledWith('quarto-color-scheme', 'alternate');
  });
});

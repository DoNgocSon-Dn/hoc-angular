import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RecipeList } from './recipe-list';

describe('RecipeList', () => {
  let component: RecipeList;
  let fixture: ComponentFixture<RecipeList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipeList],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(RecipeList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should filter recipes based on search term signal', () => {
    component.searchTerm.set('pho');
    fixture.detectChanges();
    const filtered = component.filteredRecipes();
    expect(filtered.every(r => r.name.toLowerCase().includes('pho'))).toBe(true);
  });

  it('should display empty message when search yields no results', () => {
    component.searchTerm.set('xyz123456');
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.empty-state h3')?.textContent).toContain('Không có công thức nào để hiển thị');
  });
});

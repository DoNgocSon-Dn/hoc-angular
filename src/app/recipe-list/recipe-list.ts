import { Component, signal, computed, ChangeDetectionStrategy, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { RecipeService } from '../recipe';

@Component({
  selector: 'app-recipe-list',
  imports: [FormsModule, RouterLink],
  templateUrl: './recipe-list.html',
  styleUrls: ['./recipe-list.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RecipeList {
  private readonly recipeService = inject(RecipeService);

  readonly recipes = this.recipeService.recipes;

  // Tìm kiếm
  searchTerm = signal<string>('');

  // Lọc danh mục: 'all' | 'Món Việt' | 'Món Âu' | 'Món Á' | 'Tráng Miệng' | 'Thức Uống'
  selectedCategory = signal<string>('all');

  // Bộ lọc yêu thích: 'all' | 'favorite' | 'non-favorite'
  filterStatus = signal<'all' | 'favorite' | 'non-favorite'>('all');

  favoriteCount = computed(() => this.recipes().filter(r => r.isFavorite).length);

  filteredRecipes = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    const favFilter = this.filterStatus();
    const catFilter = this.selectedCategory();

    return this.recipes().filter(r => {
      const matchesSearch = !term || r.name.toLowerCase().includes(term);
      const matchesFavorite =
        favFilter === 'all' ? true :
          favFilter === 'favorite' ? r.isFavorite :
            !r.isFavorite;
      const matchesCategory =
        catFilter === 'all' ? true :
          r.category === catFilter;

      return matchesSearch && matchesFavorite && matchesCategory;
    });
  });

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input.value);
  }

  clearSearch(): void {
    this.searchTerm.set('');
  }

  setCategory(cat: string): void {
    this.selectedCategory.set(cat);
  }

  setFilter(status: 'all' | 'favorite' | 'non-favorite'): void {
    this.filterStatus.set(status);
  }

  toggleFavorite(recipeId: number, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.recipeService.toggleFavorite(recipeId);
  }
}
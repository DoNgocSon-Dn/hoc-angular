import { Component, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RecipeModel } from '../models';
import { MOCK_RECIPES } from '../mork-recipes';
import { RouterLink } from '@angular/router';

const CATEGORY_MAP: Record<number, string> = {
  1: 'Món Âu', 2: 'Món Âu', 3: 'Món Việt', 4: 'Món Việt', 5: 'Thức Uống',
  6: 'Món Âu', 7: 'Món Á', 8: 'Món Việt', 9: 'Món Á', 10: 'Món Âu',
  11: 'Món Việt', 12: 'Tráng Miệng', 13: 'Món Âu', 16: 'Món Á', 17: 'Món Việt',
  18: 'Món Âu', 19: 'Tráng Miệng', 20: 'Thức Uống', 21: 'Món Âu', 22: 'Tráng Miệng',
  24: 'Món Việt', 25: 'Món Việt', 26: 'Món Việt', 27: 'Món Việt', 28: 'Món Việt',
  29: 'Món Việt', 30: 'Món Việt', 31: 'Món Việt', 32: 'Món Việt', 33: 'Món Âu',
  34: 'Món Âu', 35: 'Món Âu', 36: 'Món Âu', 37: 'Món Âu', 38: 'Món Á',
  39: 'Món Á', 40: 'Món Á', 41: 'Món Á', 42: 'Món Á', 43: 'Món Á',
  44: 'Thức Uống', 45: 'Thức Uống', 46: 'Thức Uống', 47: 'Thức Uống',
  48: 'Tráng Miệng', 49: 'Tráng Miệng', 50: 'Tráng Miệng', 51: 'Tráng Miệng', 52: 'Tráng Miệng'
};

const optimizeImgUrl = (url: string): string => {
  if (!url) return url;
  if (url.includes('images.unsplash.com')) {
    const baseUrl = url.split('?')[0];
    return `${baseUrl}?w=350&auto=format&fit=crop&q=75`;
  }
  return url;
};

const INITIAL_RECIPES: RecipeModel[] = MOCK_RECIPES.map(r => ({
  ...r,
  imgUrl: optimizeImgUrl(r.imgUrl),
  category: r.category || CATEGORY_MAP[r.id] || 'Món Việt'
}));

@Component({
  selector: 'app-recipe-list',
  imports: [FormsModule, RouterLink],
  templateUrl: './recipe-list.html',
  styleUrls: ['./recipe-list.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RecipeList {
  recipes = signal<RecipeModel[]>(INITIAL_RECIPES);
  selectedRecipe = signal<RecipeModel>(INITIAL_RECIPES[0]);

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

  chooseRecipe(recipe: RecipeModel): void {
    this.selectedRecipe.set(recipe);
  }

  toggleFavorite(recipeId: number, event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    this.recipes.update(list =>
      list.map(r => r.id === recipeId ? { ...r, isFavorite: !r.isFavorite } : r)
    );
    if (this.selectedRecipe().id === recipeId) {
      this.selectedRecipe.update(current => ({ ...current, isFavorite: !current.isFavorite }));
    }
  }
}
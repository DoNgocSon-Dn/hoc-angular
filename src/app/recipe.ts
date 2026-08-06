import { Injectable, signal } from '@angular/core';
import { RecipeModel } from './models';
import { MOCK_RECIPES } from './mork-recipes';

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

@Injectable({
  providedIn: 'root',
})
export class RecipeService {
  private readonly recipesSignal = signal<RecipeModel[]>(INITIAL_RECIPES);

  readonly recipes = this.recipesSignal.asReadonly();

  getAll(): RecipeModel[] {
    return this.recipesSignal();
  }

  getRecipeById(recipeId: number): RecipeModel | undefined {
    return this.recipesSignal().find(r => r.id === recipeId);
  }

  toggleFavorite(id: number): void {
    this.recipesSignal.update(list =>
      list.map(r => (r.id === id ? { ...r, isFavorite: !r.isFavorite } : r))
    );
  }
}


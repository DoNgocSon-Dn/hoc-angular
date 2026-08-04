
import { Component, ChangeDetectionStrategy, input, computed, signal, output } from "@angular/core";
import { RecipeModel } from "../models";

@Component({
  selector: 'app-recipe-detail',
  imports: [],
  templateUrl: `./recipe-detail.html`,
  styleUrls: ['./recipe-detail.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RecipeDetail {
  readonly selectedRecipe = input.required<RecipeModel>();
  readonly toggleFavorite = output<number>();

  protected servings = signal<number>(1);

  protected readonly Ingredients = computed(() =>
    this.selectedRecipe().ingredients.map((ingredient: { name: string; quantity: number; unit: string }) => ({
      name: ingredient.name,
      quantity: ingredient.quantity * this.servings(),
      unit: ingredient.unit,
    }))
  );

  adjustedIngredients(): { name: string; quantity: number; unit: string }[] {
    return this.Ingredients();
  }

  protected increaseServing(): void {
    this.servings.update((value: number) => value + 1);
  }

  protected decreaseServing(): void {
    this.servings.update((value: number) => (value > 1 ? value - 1 : 1));
  }

  protected onToggleFavorite(): void {
    this.toggleFavorite.emit(this.selectedRecipe().id);
  }
}


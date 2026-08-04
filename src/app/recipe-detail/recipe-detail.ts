import { Component, ChangeDetectionStrategy, signal, computed, inject } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { RecipeService } from "../recipe";

@Component({
  selector: 'app-recipe-detail',
  imports: [RouterLink],
  templateUrl: `./recipe-detail.html`,
  styleUrls: ['./recipe-detail.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class RecipeDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly recipeService = inject(RecipeService);

  private readonly recipeId = Number(this.route.snapshot.paramMap.get('id'));

  protected readonly recipe = computed(() =>
    this.recipeService.getRecipeById(this.recipeId)
  );

  protected readonly servings = signal<number>(1);

  protected readonly Ingredients = computed(() => {
    const current = this.recipe();
    if (!current) return [];
    return current.ingredients.map((ingredient: { name: any; quantity: number; unit: any; }) => ({
      name: ingredient.name,
      quantity: ingredient.quantity * this.servings(),
      unit: ingredient.unit,
    }));
  });

  protected increaseServing(): void {
    this.servings.update((value: number) => value + 1);
  }

  protected decreaseServing(): void {
    this.servings.update((value: number) => (value > 1 ? value - 1 : 1));
  }

  protected onToggleFavorite(): void {
    const current = this.recipe();
    if (current) {
      this.recipeService.toggleFavorite(current.id);
    }
  }
}

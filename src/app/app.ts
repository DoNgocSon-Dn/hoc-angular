import { NgComponentOutlet, JsonPipe } from "@angular/common"
import { Component, ChangeDetectionStrategy } from "@angular/core";
import { RecipeList } from "./recipe-list/recipe-list";


@Component({
  selector: 'app-root',
  imports: [ RecipeList],

  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  
}
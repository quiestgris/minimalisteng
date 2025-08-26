import { Component } from '@angular/core';
import { articles } from '../../store/articleWindows';
import { ArticleWindow } from "../../models/articleWindow.model";
import { CommonModule, registerLocaleData } from '@angular/common';

@Component({
  selector: 'app-main',
  imports: [CommonModule],
  templateUrl: './main.html',
  styleUrl: './main.css'
})
export class Main {
  articles: ArticleWindow[] = articles;
}

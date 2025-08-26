import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./components/header/header";
import { Main } from "./components/main/main";
import { CompanyPresentation } from "./components/company-presentation/company-presentation";
import { AsideComponent } from "./components/aside-component/aside-component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Main, CompanyPresentation, AsideComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('minimalisteng');
}

import { Component, signal } from "@angular/core";
import { computerMove, playTrain, startTrain, tileWords, trainStatus } from "@johnmorrisdotca/domino";

@Component({
  selector: "app-table",
  standalone: true,
  template: `<section style="max-width: 480px">
    <p role="status">{{ status() }}</p>
    <p>{{ hand() }}</p>
    <button type="button" [disabled]="game().phase === 'finished'" (click)="next()">Next move</button>
  </section>`,
})
export class TableComponent {
  game = signal(startTrain(9, ["", "", ""], 2026, { length: "full", doubles: "one", mexican: "any" }, [false, true, true])!);
  status = () => trainStatus(this.game(), "en", 0);
  hand = () => this.game().hands[0]!.map(tileWords).join(" ");
  next() {
    this.game.update((now) => playTrain(now, computerMove(now)) ?? now);
  }
}

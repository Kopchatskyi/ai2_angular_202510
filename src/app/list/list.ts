import {Component, OnInit} from '@angular/core';
import {Person} from '../person';
import {PersonLs} from '../person-ls';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-list',
  imports: [
    RouterLink
  ],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List implements OnInit {
  people: Person[] = [];

  constructor(private personLsService: PersonLs) {}

  ngOnInit(): void {
    this.people = this.personLsService.getAll();
  }
  delete(index: number): void {
    if (confirm('Czy na pewno chcesz usunąć tę osobę?')) {
      this.personLsService.deletePerson(index);
      this.personLsService.getAll();
    }
  }
}

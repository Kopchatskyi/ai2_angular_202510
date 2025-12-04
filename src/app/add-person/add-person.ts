import {Component, OnInit} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Person } from '../person';
import { PersonLs} from '../person-ls';

@Component({
  selector: 'app-add-person',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-person.html',
  styleUrl: './add-person.css'
})
export class AddPerson implements OnInit{
  person: Person = {
    firstName: '',
    lastName: '',
    age: 0,
    address: {
      city: '',
      street: '',
      postCode: ''
    }
  };

  constructor(
    private personLsService: PersonLs,
    private router: Router
  ) {}

  save(): void {
    this.personLsService.addPerson(this.person);
    this.router.navigate(['/list']);
  }
  ngOnInit(){

  }
}

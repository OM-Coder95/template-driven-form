import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit {

  @ViewChild("form") ngForm !: NgForm;

  constructor() { }

  ngOnInit(): void {
  }

  mocArr = [
    { contactMode: 'Phone' },
    { contactMode: 'Email' },
    { contactMode: 'SMS' }
  ]
  onFormSubmit() {
    console.log(this.ngForm.value)
    console.log(this.ngForm.valid)
  }

}

import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'signup';
  user = {
    firstname: '',
    lastname: '',
    email: '',
    contact: '',
    age: null,
    gender: '',
    address: '',
    password: '',
    confirmPassword: ''
  };

  onSubmit(form:any) {
    this.user = form.value;
    console.log(this.user);
    alert('Form submitted successfully!');
    form.reset();
  }
}

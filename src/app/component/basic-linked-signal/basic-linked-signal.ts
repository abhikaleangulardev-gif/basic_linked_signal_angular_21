import { Component, effect, linkedSignal, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-basic-linked-signal',
  imports: [],
  templateUrl: './basic-linked-signal.html',
  styleUrl: './basic-linked-signal.css',
})
export class BasicLinkedSignal {

  // 1 first scenario baised
  firstname: WritableSignal<string> = signal<string>('abhishek');
  lastname: WritableSignal<string> = signal<string>('kale');

  constructor() {
    effect(() => console.log('first name >>>>', this.firstname()));
    effect(() => console.log('full name >>>>', this.fullname()));
  }

  fullname = linkedSignal({
    source: () => this.firstname,
    // computation: (source: any) => source()
    computation: (newOption: any, prevalue: any) => {
      // debugger;
      const fullname = newOption() + ' ' + this.lastname();
      return fullname;
    },
    equal: (a, b) => a === b
  });

  onChangeFirstName() {
    this.firstname.set('meena')
  }


  // 2. second scenario basiced

  user: WritableSignal<{ name: string, id: number }> = signal({ name: 'abhishek', id: 233 });


  email = linkedSignal({
    source: () => this.user,
    computation: function (userSignal) {
      const user = userSignal();
      return `${user.name + user.id }@gmail.com`;
    },
    equal: function (a: string, b: string) {
      alert(`a value >>>>> + ${a}`);
      alert(`b value >>>>> + ${b}`);

      return a === b;
    }
  });


  onChangeEmailId() {
    this.user.set({ name: 'meena', id: 144 });
  }

}

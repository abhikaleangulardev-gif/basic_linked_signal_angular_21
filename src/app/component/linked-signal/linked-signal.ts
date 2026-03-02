import { Component, computed, linkedSignal, signal, WritableSignal } from '@angular/core';

export interface Mobile {
  name: string;
  img: string;
  storage: {
    [key: string]: number; // storage : price
  };
}


@Component({
  selector: 'app-linked-signal',
  imports: [],
  templateUrl: './linked-signal.html',
  styleUrl: './linked-signal.css',
})
export class LinkedSignal {

  constructor() {
    console.log('Initial Model:', this.mySelectModels());
    console.log('Initial Storage:', this.storageList());
  }
  myModels = signal<Mobile[]>([
    {
      name: 'Apple',
      img: 'https://wallpapers.com/images/hd/dark-blue-iphone-vod3q58rziigjl3r.jpg',
      storage: {
        '128GB': 80000,
        '256GB': 90000,
        '512GB': 100000
      }
    },
    {
      name: 'Samsung',
      img: 'https://wallpapercave.com/wp/wp15611079.webp',
      storage: {
        '256GB': 60000,
        '512GB': 70000
      }
    }
  ]);

  myMobileList = computed(() => {
    // return Object.keys(this.myModels());
    return this.myModels();
  });

 mySelectModels = linkedSignal({
  source: () => this.myModels(),
  computation: (models) => models[0] // Default to the first one
});

  storageList = computed(() => Object.entries(this.mySelectModels().storage))

  mySelectStorageList = linkedSignal(() => this.storageList()[0]);
}

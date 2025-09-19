import { Component,computed,effect,linkedSignal,signal } from '@angular/core';
import { RouterModule } from '@angular/router';


@Component({
  imports: [RouterModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  price =signal (10);
  quantity =signal (25);

  total = computed(()=>
  this.price()*this.quantity()// computed es un señl calculable 
)

increseQuantity(){
  this.quantity.update((val)=> val+1)

}

decreaseQuantity(){
  this.quantity.update((val)=> {
    return val===0 ? 0 : val-1
  })
}

count = signal (0)
resulteffect = effect(()=>{
  console.log(`Count es ${this.count}`)
})


increseCount(){
  this.count.update((val)=> val+1)

}

decreaseCount(){
  this.count.update((val)=> {
    return val-1
  })
}

resultLimit = signal(5)
searchValue = signal('')

result = linkedSignal({
  source: this.searchValue,
  computation:()=>{
    return 0 ;
  }
});

nextPage(){
  this.result.update(page=>page+1)
}

previewPage(){
  this.result.update(page=>page-1)
}
}

function formatValue(value:string | number | boolean): string | number | boolean {
  if (typeof value === "string") {
    return value.toUpperCase();
  }

  if (typeof value === "number") {
    return value * 10;
  }

  if (typeof value === "boolean") {
    return !value;
  }
  return value;
}


function getLength(input:string|any[]):number{
    let count=0
    let arr=0
          if(typeof input==='string'){
              for(let i of input){
                   count++
              }
              return count
          }
      if(Array.isArray(input)){
           for(let i of input){
           arr++
           }
           return arr
      }
      return 0

}



class Person{
    name:string;
    age:number;
    constructor(name:string,age:number){
       this.name=name
       this.age=age
    }
    getDetails():string{
        return `'Name: ${this.name}, Age: ${this.age}'`
    }

}


type Item = {
  title: string;
  rating: number;
};

function filterByRating(items: Item[]): Item[] {

  return items.filter(item => {
    if(item.rating<0 || item.rating>5){
         return false
    }else{
        return item.rating >= 4
    }
  });
} 

type UserObj = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

function filterActiveUsers(users: UserObj[]): UserObj[] {
  return users.filter(user => user.isActive === true);
} 

interface Book{
      title: string,
  author: string,
  publishedYear:number,
  isAvailable: boolean,
}
function printBookDetails(object:Book){
      console.log(`Title: ${object.title}, Author: ${object.author}, Published: ${object.publishedYear}, Available: ${object.isAvailable}`)
} 

function getUniqueValues<T extends string | number>(arr1: T[], arr2: T[]): T[] {
  const arrays: T[] = [...arr1, ...arr2];
  const unique: T[] = [];

  for (let i = 0; i < arrays.length; i++) {
    let count=0

   
    for (let j = 0; j < unique.length; j++) {
      if (arrays[i] === unique[j]) {
     count++
        break; 
      }
    }


    if (count ==0) {
      unique.push(arrays[i]);
    }
  }

  return unique;
} 


type Product = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

function calculateTotalPrice(products: Product[]): number {
  const totalPrice = products.reduce((total, item) => {
    
    if (item.discount !== undefined && (item.discount < 0 || item.discount > 100)) {
      throw new Error("Invalid discount: must be between 0 and 100");
    }
    
    const discountAmount = item.discount
      ? (item.price * item.quantity * item.discount) / 100
      : 0;

    return total + (item.price * item.quantity - discountAmount);

  }, 0);

  return totalPrice;
}

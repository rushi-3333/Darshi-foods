const menu={
  "Delicious-Pizza_20": {
    "name": "Delicious Pizza",
    "price": 20
  },
  "Delicious-Pizza_17": {
    "name": "Delicious Pizza",
    "price": 17
  },
  "Delicious-Pasta_18": {
    "name": "Delicious Pasta",
    "price": 18
  },
  "French-Fries_10": {
    "name": "French Fries",
    "price": 10
  },
  "Tasty-Burger_12": {
    "name": "Tasty Burger",
    "price": 12
  },
  "Tasty-Burger_14": {
    "name": "Tasty Burger",
    "price": 14
  },
  "Delicious-Burger_15": {
    "name": "Delicious Burger",
    "price": 15
  }
};
export function price(items){
  let subtotal=0;
  const lines=items.map(({id,quantity})=>{
    if(typeof id!=="string"||!Object.hasOwn(menu,id))throw Error();
    const item=menu[id];
    subtotal+=item.price*quantity;
    return {id,quantity,...item};
  });
  const gst=Number((subtotal*.05).toFixed(2));
  return {items:lines,subtotal,gst,total:subtotal+gst};
}

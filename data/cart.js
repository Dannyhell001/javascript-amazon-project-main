export const cart = [];



export function addtocart(eachProductid){
   let matchingItem = '';
   let productcount = document.querySelectorAll('.no-of-product')

  cart.forEach((cartItem) => {
    if(eachProductid === cartItem.nameofproductid){
      matchingItem = cartItem;
    }
  });
  if(matchingItem){
    matchingItem.quantity ++;
  } else {
     cart.push({
    nameofproductid: eachProductid,
    quantity: 1
  });
  }
}

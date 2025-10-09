export let cart = JSON.parse(localStorage.getItem('cart')) ||



[{
  productId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",

  quantity: 2,
  deliveryOptionId: '1'
},
{
  productId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    
    quantity:2, //we just need the prduct id here beacause it will automatically get the other details about the product called normalizing of data...correct
    deliveryOptionId: '2'
}];




  

function saveToStorage(){
  localStorage.setItem('cart', JSON.stringify(cart));
}




export function addtocart(ProductId){
   let matchingItem;
   //dunno if its same as let matchingItem = ''; but we'll find out soon enough

   // FIRST LOOP TRO THR CART ITEMS,
   // THEN, IF ITEM IS MATCHED TO THE DATA ATTRIBUTE

  cart.forEach((cartItem) => {
    if(ProductId === cartItem.productId){ //IF const of the DATA ATTRIBUTE === CARTITEM.the js-product-id i.e  the js data attribute
      matchingItem = cartItem;
    }
  }); 

  if(matchingItem){
    matchingItem.quantity +=1;
  } else {
     cart.push({
    productId: ProductId,
    quantity: 1,
    deliveryOptionId: '1'
  }
  );
  }
  saveToStorage();

}
// so technically what we did iin this last bloc of code is that we made sure that if the product has'nt been matched inside the cart we added plus one each time

export function removeFromCart(productId){
  const newCart = [];

  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId){
      newCart.push(cartItem)
      
    }
    

  });
     
  cart = newCart;
  saveToStorage();
}

export function updateDeliveryOption(productId, deliveryOptionId){
  let matchingItem;

cart.forEach((cartItem) => {
  if(productId === cartItem.productId){
  matchingItem = cartItem;
  }
});

  matchingItem.deliveryOptionId = deliveryOptionId;


  saveToStorage();

}

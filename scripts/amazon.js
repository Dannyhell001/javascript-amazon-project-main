import {cart} from '../data/cart.js';
import {products} from '../data/products.js';

let productHTML = '';

products.forEach((products) => {
      productHTML += `<div class="product-container">
              <div class="product-image-container">
                <img class="product-image"
                  src="${products.image}">
              </div>

              <div class="product-name limit-text-to-2-lines">
               ${products.name}
              </div>

              <div class="product-rating-container">
                <img class="product-rating-stars"
                  src="images/ratings/rating-${products.rating.stars * 10}.png">
                <div class="product-rating-count link-primary">
                  ${products.rating.count}
                </div>
              </div>

              <div class="product-price">
                ${(products.priceCents / 100).toFixed(2)}
              </div>

              <div class="product-quantity-container">
                <select>
                  <option selected value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                  <option value="6">6</option>
                  <option value="7">7</option>
                  <option value="8">8</option>
                  <option value="9">9</option>
                  <option value="10">10</option>
                </select>
              </div>

              <div class="product-spacer"></div>

              <div class="added-to-cart">
                <img src="images/icons/checkmark.png">
                Added
              </div>

              <button class="add-to-cart-button button-primary js-add-to-cart" data-product-id="${products.id}"> 
                Add to Cart
              </button>
            </div>`
 //included the data atrribute product.name so that we can know which product we are adding to our cart
}) ;
document.querySelector('.js-product-grid').innerHTML = productHTML;


function addtocart(eachProductid){
   let matchingItem = '';

  cart.forEach((item) => {
    if(eachProductid === item.nameofproductid){
      matchingItem = item;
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


document.querySelectorAll('.js-add-to-cart').forEach((button)=> {
  button.addEventListener('click', () => {
   // if you console.log(button.dataset) and click on each button it wll show the product name of each product in the console
  const eachProductid = button.dataset.productId  //productName is actually the class of the button converted camel case initially data-product-id from kerbeb case

  //to increase the product in the cart
 addtocart(eachProductid);
  let cartQuantity = 0;

  cart.forEach((item) => {
    cartQuantity += item.quantity
    document.querySelector('.cart-quantity').innerHTML = cartQuantity
  }) 


  console.log(cart)
  });
})
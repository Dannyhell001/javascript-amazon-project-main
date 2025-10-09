import { cart, removeFromCart, updateDeliveryOption } from '../data/cart.js'

import { products } from '../data/products.js'

import { formatCurrency } from './utils/money.js'; //named export(can exportn mulitiple constants,variables and function) uses the curly bracket

import dayjs from 'https://unpkg.com/dayjs@1.11.10/esm/index.js';



import { deliveryOption } from '../data/deliveryOptions.js'; 


function renderOrderSummary(){



  let cartSummaryhtml;


cart.forEach((cartItem) => {
 // const productid = cartItem.productid

  let matchingproduct;

  products.forEach((product) => {
    if(product.id === cartItem.productId){ //note productid is the canstant we got from the data attribute
      matchingproduct = product;
    }
  }); 

  const deliveryOptionId = cartItem.deliveryOptionId;

  let deliveryOptions;

  deliveryOption.forEach((option) => {
    if (option.id === deliveryOptionId){
      deliveryOptions = option;
    }
  })

      const today = dayjs()
    const deliveryDate = today.add(deliveryOptions.deliveryDate, 'days');
    const dateString = deliveryDate.format('dddd, MMMM D');
  
  cartSummaryhtml += 
  `<div>
<div class="cart-item-container 
js-cart-item-container-${matchingproduct.id}">
        <div class="delivery-date">
          Delivery date: ${dateString}
        </div>

        <div class="cart-item-details-grid">
          <img class="product-image"
            src="${matchingproduct.image}">

          <div class="cart-item-details">
            <div class="product-name">
              ${matchingproduct.name}
            </div>
            <div class="product-price">
              ${formatCurrency(matchingproduct.priceCents)}
            </div>
            <div class="product-quantity">
              <span>
                Quantity: <span class="quantity-label">${cartItem.quantity}</span>
              </span>
              <span class="update-quantity-link link-primary">
                Update
              </span>
              <span class="delete-quantity-link link-primary js-delete-link" data-product-id="${matchingproduct.id}">
                Delete
              </span>
            </div>
          </div>

          <div class="delivery-options">
            <div class="delivery-options-title">
              Choose a delivery option:
            </div>
            ${deliveryOptionHTML(matchingproduct, cartItem)}
          </div>
        </div>
      </div>
  `;
 
});

function deliveryOptionHTML(matchingproduct, cartItem){

  let html = '';
  deliveryOption.forEach((deliveryOption) => {

    const today = dayjs()
    const deliveryDate = today.add(deliveryOption.deliveryDate, 'days');
    const dateString = deliveryDate.format('dddd, MMMM D');

    const priceString = deliveryOption.priceCents === 0
    ? 'Free'
    : `${formatCurrency(deliveryOption.priceCents)}-`;
    //tenary operation if the first part is true the value is true the value is equal to the questio mark and if is false the value is equal to the colon :

    const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

    html +=
  `
    <div class="delivery-option js-delivery-option" data-product-id="${matchingproduct.id}" data-delivery-option-id="${deliveryOption.id}">
              <input type="radio"
              ${isChecked ?  'checked' : ''}
                class="delivery-option-input"
                name="delivery-option-${matchingproduct.id}">
              <div>
                <div class="delivery-option-date">
                 ${dateString}
                </div>
                <div class="delivery-option-price">
                  ${priceString} - Shipping
                </div>
              </div>
            </div>
        `
  });
  return html
}
 
document.querySelector('.js-order-summary').innerHTML = cartSummaryhtml

document.querySelectorAll('.js-delete-link').forEach((link) => {
  link.addEventListener('click', () => {
    const productId = link.dataset.productId//  productId is the data attribute converted to camel case
    removeFromCart(productId);

   const container = document.querySelector(`.js-cart-item-container-${productId}`);
    
    container.remove();

  });
})

document.querySelectorAll('.js-delivery-option').forEach((element) => {
  element.addEventListener('cick', () => {
    const {productId, deliveryOptionId} = element.dataset;
    updateDeliveryOption(productId, deliveryOptionId);
    
    renderOrderSummary();

  })
})
}

renderOrderSummary();
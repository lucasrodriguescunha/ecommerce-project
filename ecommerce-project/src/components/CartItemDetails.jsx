import axios from 'axios';
import { formatMoney } from '../utils/money';
import { useState } from 'react';
import './CartItemDetails.css';

export function CartItemDetails({ cartItem, loadCart }) {
  const [quantityIsUpdated, setQuantityIsUpdated] = useState(false);

  const deleteCartItem = async () => {
    await axios.delete(`/api/cart-items/${cartItem.productId}`);
    await loadCart();
  };

  return (
    <>
      <img className="product-image"
        src={cartItem.product.image} />

      <div className="cart-item-details">
        <div className="product-name">
          {cartItem.product.name}
        </div>
        <div className="product-price">
          {formatMoney(cartItem.product.priceCents)}
        </div>
        <div className="product-quantity">
          <span>
            Quantity:
            {quantityIsUpdated ? (
              <input
                type="text"
                className="quantity-input"
                defaultValue={cartItem.quantity}
              />
            ) : (
              <span className="quantity-label">
                {cartItem.quantity}
              </span>
            )}
          </span>
          <span
            className="update-quantity-link link-primary"
            onClick={() => setQuantityIsUpdated(prev => !prev)}
          >
            Update
          </span>
          <span
            className="delete-quantity-link link-primary"
            onClick={deleteCartItem}
          >
            Delete
          </span>
        </div>
      </div>
    </>
  );
}
import { DeliveryOptions } from '../../pages/checkout/DeliveryOptions';
import { CartItemDetails } from '../../components/CartItemDetails';
import { DeliveryDate } from '../checkout/DeliveryDate';

export function OrderSummary({ cart, deliveryOptions }) {
  return (
    <div className="order-summary">
      {cart.map((cartItem) => (
        <div key={cartItem.productId} className="cart-item-container">
          <DeliveryDate
            cartItem={cartItem}
            deliveryOptions={deliveryOptions}
          />

          <div className="cart-item-details-grid">
            <CartItemDetails cartItem={cartItem} />

            <DeliveryOptions
              cartItem={cartItem}
              deliveryOptions={deliveryOptions}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
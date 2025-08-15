import React, { useContext, useState } from 'react';
import { CART_CONTEXT } from './AppContext';

const Cart = ({ onClose }) => {
    const { cart, setCart } = useContext(CART_CONTEXT);
    const [donation, setDonation] = useState(100);

    const handleQuantityChange = (index, delta) => {
    const updated = [...cart];
    const newQty = updated[index].qty + delta;

    if (newQty < 1) {

        updated.splice(index, 1);
    } else {
        updated[index].qty = newQty;
    }

    setCart(updated);
};

    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = total * 0.1;
    const finalTotal = total - discount + donation;

    return (
        <div className='cart-panel'>
    <h2 className='cart-header'>Your cart</h2>

    {cart.map((item, index) => (
        <div className='cart-item' key={item.name}>
            <div className='cart-item-info'>
                <img src={item.img} alt="" />
                <div>
                    <p className='cart-item-name'>{item.name}</p>
                    <p className='cart-item-price'>{item.price.toLocaleString()} с</p>
                </div>
            </div>
            <div className='qty-controls'>
                <button
                    className='qty-btn'
                    onClick={() => handleQuantityChange(index, -1)}
                >
                    –
                </button>
                <span className='qty-number'>{item.qty}</span>
                <button
                    className='qty-btn'
                    onClick={() => handleQuantityChange(index, 1)}
                >
                    +
                </button>
            </div>
        </div>
    ))}

    <div className='donation-block'>
        <p className='donation-title'>Donation:</p>
        <div className='donation-options'>
            {[0,20, 50, 100, 200].map(amount => (
                <button
                    key={amount}
                    className={`donation-btn ${donation === amount ? 'active' : ''}`}
                    onClick={() => setDonation(amount)}
                    >
                        {amount === 0 ? 'No Donation': `${amount}c`}
                
                   
                </button>
            ))}
        </div>
    </div>

    <div className='cart-summary'>
        <div className='summary-row'>
            <span>Products ({cart.length} grand)</span>
            <span>{total.toLocaleString()} с</span>
        </div>
        <div className='summary-row discount'>
            <span>Discount 10%</span>
            <span>-{discount.toLocaleString()} с</span>
        </div>
        <div className='summary-row'>
            <span>Donation</span>
            <span>{donation.toLocaleString()} с</span>
        </div>
        <div className='summary-total summary-row'>
            <span>Total</span>
            <span>{finalTotal.toLocaleString()} с</span>
        </div>
    </div>

    <button className='checkout-btn'>Place an order</button>
    <button className='close-btn' onClick={onClose}>Close</button>
</div>

    );
};

export default Cart;
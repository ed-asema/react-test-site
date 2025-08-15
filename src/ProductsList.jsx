import React, { useContext, useState } from 'react'
import { CART_CONTEXT } from './AppContext'
import Cart from './Cart'

const ProductsList = () => {
    const { list, cart, setCart } = useContext(CART_CONTEXT)
    const [showCart, setShowCart] = useState(false)

    const addToCart = (product) => {
        const existing = cart.find(item => item.name === product.name)
        if (existing) {
            setCart(cart.map(item =>
                item.name === product.name ? { ...item, qty: item.qty + 1 } : item
            ))
        } else {
            setCart([...cart, { ...product, qty: 1 }])
        }
        setShowCart(true)
    }

    return (
        <>
            <div className='products'>
                {list.map(item => (
                    <div className='card' key={item.name}>
                        <img src={item.img} alt="" />
                        <h2>{item.name}</h2>
                        <h4>{item.price.toLocaleString()} с</h4>
                        <button onClick={() => addToCart(item)}>Add to cart</button>
                    </div>
                ))}
            </div>
            {showCart && <Cart onClose={() => setShowCart(false)} />}
        </>
    )
}

export default ProductsList
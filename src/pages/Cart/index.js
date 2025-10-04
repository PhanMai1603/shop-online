import { useDispatch, useSelector } from "react-redux";
import "./Cart.scss";
import CartList from "./CartList";
import { deleteAll } from "../../actions/cart";

function Cart() {
  const cart = useSelector((state) => state.cartReducer);
  const dispatch = useDispatch ();
  const total = cart.reduce((sum, item) => {
        const priceNew = (item.info.price*(100 - item.info.discountPercentage)/100);
    return sum + priceNew*item.quantity;
  }, 0);

  const handleDeleteAll = () => {
    dispatch(deleteAll());
  }

  return (
    <>
      <div className="box-head">
        <h2>gio hang</h2>
        <button onClick={handleDeleteAll}>xoa tat ca </button>
      </div>

      <div>
        {cart.length > 0 ? (
          <>
            <CartList />
            <div className="cart__total">
              tong tien : <span>{total.toFixed(2)}$</span>
            </div>
          </>
        ) : (
          <>Gio hang trong </>
        )}
      </div>
    </>
  );
}

export default Cart;

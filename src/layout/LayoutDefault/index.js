import "./LayoutDefault.scss";
import {Outlet } from "react-router-dom";
import { Link } from "react-router-dom";
import CartMini from "../../components/CartMini";
function LayoutDefault() {

  return (
    <>
      <div className="layout-default">
        <header className="layout-default__header">
          <div className="layout-default__logo">
            <Link to="/">Logo</Link>
          </div>
          <div className="layout-default__cart">
            <CartMini />
           
            </div>
        </header>
        <main className="layout-default__main">
          <Outlet />
        </main>

        <footer className="layout-default__footer">
          copyright @2025 by me
        </footer>
      </div>
    </>
  );
}

export default LayoutDefault;

import { useEffect, useState } from "react";
import { MENU } from "./data/menu";
import { useCart } from "./hooks/useCart";
import MenuCard from "./components/MenuCard";
import OrderItem from "./components/OrderItem";
import CartTotals from "./components/CartTotals";

export default function App() {
  const [dark, setDark] = useState(false);
  const { items, total, fmt, add, inc, dec } = useCart(MENU);

  useEffect(() => {
    const saved = localStorage.getItem("ff-theme");
    if (saved === "dark") setDark(true);
  }, []);
  useEffect(() => {
    localStorage.setItem("ff-theme", dark ? "dark" : "light");
  }, [dark]);

  // Wrapper classes for a simple dark/light toggle
  const wrap = dark ? "bg-dark text-white min-vh-100" : "bg-white text-dark min-vh-100";
  const frameBorder = dark ? "border-light" : "border-dark";

  return (
    <div className={wrap}>
      {/* Header */}
      <header className="container py-3">
        <div className="d-grid" style={{ gridTemplateColumns: "120px 1fr 120px", alignItems: "center" }}>
          <button
            className={`btn btn-sm ${dark ? "btn-outline-light" : "btn-outline-dark"}`}
            onClick={() => setDark(d => !d)}
          >
            {dark ? "Light mode" : "Dark mode"}
          </button>

          <h1 className="text-center fw-semibold m-0">Fast Food Menu</h1>
          <span />
        </div>
      </header>

      {/* Main outer frame */}
      <main className="container pb-5">
        <div className={`outer-frame ${frameBorder}`}>
          <section className={`row g-0 border-bottom ${frameBorder}`}>
            {MENU.map((m) => (
              <div className="col-4 p-3 border-end" key={m.id} style={{ borderColor: "inherit" }}>
                <MenuCard item={m} onAdd={add} dark={dark} />
              </div>
            ))}
          </section>

          {/* Order block */}
          <section className="p-3">
            <h2 className="h3 fw-semibold mb-3">Your order</h2>

            <div className={`p-3 ${dark ? "bg-body-tertiary bg-opacity-25" : "bg-light"} ${frameBorder} border`}>
              <div className="row g-4">
                {/* Left: details */}
                <div className="col-lg-8">
                  <h3 className="h5 fw-semibold mb-3">Order details</h3>

                  {items.length === 0 ? (
                    <p className="fst-italic text-secondary m-0">
                      No items yet. Add something tasty above.
                    </p>
                  ) : (
                    <ul className="list-unstyled m-0 d-grid gap-2">
                      {items.map((it) => (
                        <OrderItem key={it.id} item={it} onInc={inc} onDec={dec} fmt={fmt} dark={dark} />
                      ))}
                    </ul>
                  )}
                </div>

                {/* Right: totals */}
                <div className="col-lg-4">
                  <div className={`p-3 border ${frameBorder}`}>
                    <CartTotals items={items} total={total} fmt={fmt} />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

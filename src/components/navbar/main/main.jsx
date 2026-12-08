import "./main.css";
import CoinImg from "../../../assets/Tanga.png";
import { useState } from "react";

function Main() {
  const [coin, setCoin] = useState(0);
  const [clicks, setClicks] = useState([]);
  const [modal, setModal] = useState(false);
  const [upgrade, setUpgrade] = useState(1);
  const [clickUp,setClickUp]=useState(5)
  const [buyUpgradePrice,setBuyUpgradePrice]=useState(500)

  const handleTap = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoin((prev) => prev + upgrade);
    const newClick = { id: Date.now() + Math.random(), x, y };
    setClicks((prev) => [...prev, newClick]);
    setTimeout(() => {
      setClicks((prev) => prev.filter((item) => item.id !== newClick.id));
    }, 1000);
  };

  const buyUpgrade = () => {
    if (coin >=buyUpgradePrice ) {
      setCoin(coin -buyUpgradePrice );
      setModal(false);
      setUpgrade(clickUp);
      setClickUp(clickUp+5)
      setBuyUpgradePrice(buyUpgradePrice*2)
    }
  };

  return (
    <>
      <main>
        <div className="cards">
          <div className="card" onClick={() => setModal(true)}>
            <p>Bosish kuchi</p>
            <h3>+{upgrade}</h3>
          </div>
          <div className="card">
            <p>Keyingi daraja</p>
            <h3>25 000</h3>
          </div>
          <div className="card">
            <p>Jami bosish</p>
            <h3>15 000</h3>
          </div>
        </div>
        <div className="coin">
          <img src={CoinImg} alt="" />
          <h1>{coin}</h1>
        </div>

        <section className="click">
          <img src={CoinImg} alt="" className="imgcoin" onClick={handleTap} />
          <p>Tangani bos!</p>
          {clicks.map((click) => (
            <span
              key={click.id}
              className="floating-plus-one"
              style={{ left: `${click.x}px`, top: `${click.y}px` }}
            >
              +{upgrade}
            </span>
          ))}
        </section>
      </main>

      {modal ? (
        <div className="level">
          <button className="close" onClick={() => setModal(false)}>
            X
          </button>
          <div className="level_card">
            <div className="level_avatar">+{clickUp}</div>
            <div className="level_info">
              <h3>Upgrade level</h3>
              <p>+{clickUp} added your coin</p>
            </div>
            <div className="card_button">
              <button className="buy" onClick={buyUpgrade}>
                {buyUpgradePrice}
              </button>
            </div>
          </div>
        </div>
      ) : (
        ""
      )}
    </>
  );
}

export default Main;
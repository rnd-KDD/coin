import { useState } from "react"
import "./navbar.css"

function Navbar(){
    const [active,setActive]=useState("game")
    return(
        <>
         <nav>
        <a
          className={`menu ${active === "game" && "active"}`}
          onClick={() => setActive("game")}
        >
          Game
        </a>
        <a
          className={`menu  ${active === "market" && "active"}`}
          onClick={() => setActive("market")}
        >
          Market
        </a>
        <a
          className={`menu  ${active === "level" && "active"}`}
          onClick={() => setActive("level")}
        >
          Level
        </a>
      </nav>
        </>
    )
}

export default Navbar
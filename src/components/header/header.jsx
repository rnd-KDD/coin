import "./header.css"

function Header() {
    return (
        <>
            <header>
                <div className="head_left">
                    <div className="circle">D</div>
                    <div className="text">
                        <h3>Salom, Dinura!</h3>
                        <p>Bugun 340 marta bosding</p>
                    </div>
                </div>
                <div className="head_right">
                    <button className="head_button">
                        <span></span>
                        Kumush
                    </button>
                </div>
            </header>
        </>
    )
}

export default Header
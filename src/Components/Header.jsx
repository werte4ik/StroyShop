import { useState } from "react"
import { Link } from "react-router-dom"
import {ChevronDown} from "lucide-react"
import { publicAsset } from "../publicAsset.js"
const Header = () =>{
    const [Hover,setHover] = useState(false)

    return(
    <>
    <header>
        <div className="header_top" onMouseLeave={() => setHover(false)}>
            <div className="headerAllAbout">
                <Link to = ""><span className="header_text">О компании</span></Link>
                <Link to = ""><span className="header_text">Оплата</span></Link>
                <Link to = ""><span className="header_text">Доставка</span></Link>
                <Link to = ""><span className="header_text">Гарантии и возврат</span></Link>
                <Link to = ""><span className="header_text">Пункты выдачи</span></Link>
                <Link to = ""><span className="header_text">Контакты</span></Link>
            </div>
            <div className="header_top_contacts" >
                <Link to = "" onMouseEnter={() => setHover(true)} >
                <span className="phone-login">
                    +7 (812) 334-16-39
                    <ChevronDown className={`Rotate ${Hover ? "Rotate_active" : ""}`} />
                </span>
                </Link>
                {Hover &&
                <div className="module" id="module_js">
                    <p className="module_text">Режим работы</p>
                    <p className="module_text">Пн-Пт, с 9:00-19:00</p>
                    <p className="module_text">Email:</p>
                    <p className="module_text">sale@msnab.spb.ru</p>
                    <p className="module_text">Соцсети и мессенджеры:</p>
                </div>
                }
                <Link to = ""><span>✉ sale@msnab.spb.ru</span></Link>
                <Link className="social-link" to="https://t.me/sb_c_ru" target="_blank" rel="nofollow" aria-label="Telegram">
                    <img
                        src={publicAsset("telegram-svgrepo-com.svg")}
                        alt="Telegram"
                        width={32}
                        height={32}
                        style={{ display: "inline-block" }}
                    />
                </Link>
                <Link className="social-link Max-icon" to="/" aria-label="Max">
                    <img src="https://maxicons.ru/icons/MAX.svg" alt="MAX" width={32} height={32} />
                </Link>
            </div>
        </div>
    </header>
    </>
    )
}
export default Header
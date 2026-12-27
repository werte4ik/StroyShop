import {ChevronDown} from "lucide-react"
import { useState } from "react"
const Catalog_sidebar = () =>{
    const [Open,setOpen] = useState(false)
    return(
        <section className="filter_div">
            <div className="filter_sidebar_check" onClick={()=> setOpen(!Open)}>Фильтр подбора  <ChevronDown className={`Rotate ${Open ? "Rotate_active" : ""} Filter_arrow`} /></div>
            {Open &&
                <div className="sidebar_filter">
                <p>Нечего фильтровать</p>
            </div>}
        </section>
    )
}
export default Catalog_sidebar
import Header from "../Components/Header"
import { Outlet as RouterOutlet } from "react-router-dom"
import MainHeader from "../Components/MainHeader"

const Outlet = ({ search, setSearch }) => {
    return(
        <>
        <Header/>
        <MainHeader setSearch = {setSearch} search = {search}/>
        <RouterOutlet/>

        </>
    )
}

export default Outlet
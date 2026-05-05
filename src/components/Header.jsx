//import chefClaudeLogo from 
import "./Header.css"

export default function Header() {
    return(
        <header className="header">
           <img src={`${import.meta.env.BASE_URL}chef-logo.png`} alt="Chef Claude"/>
            <h1>Chef Claude</h1>
        </header>
    )
}
import React from 'react'
import './navbar.css'
import NavItem from './NavItem'

const Navbar = ({brand, items, align="center", position="top", sticky=true, layout="horizontal"}) => {
  return (
    <header className={`align${align} pos${position} ${sticky && "sticky"} layout${layout}`}>
        <div className="logo">
            {brand.logoUrl && <img src={brand.logoUrl} />}
            <h1>{brand.name}</h1>
        </div>
        <nav>
            {items.map(i => (
                <NavItem key={i.id} {...i} />
            ))}
        </nav>
    </header>
  )
}

export default Navbar
import React from 'react'
import './navbar.css'
import NavItem from './NavItem'

const Navbar = ({brand, items, align="center", position="top", sticky=true, layout="horizontal"}) => {
  return (
    <header className={`${align} ${position} ${sticky && "sticky"} ${layout}`}>
        <div className="logo">
            {brand.logoUrl && <img src={brand.logoUrl}  />}
            <h2>{brand.name}</h2>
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
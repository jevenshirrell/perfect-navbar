import {useEffect, useState} from 'react'
import './navbar.css'
import NavItem from './NavItem'

const Navbar = ({brand, items, align="center", position="top", sticky=true, layout="horizontal"}) => {
    const [open, setOpen] = useState("")

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                setOpen("")
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, []);
    
    return (
        <header className={`align${align} pos${position} ${sticky ? "sticky" : ""} layout${layout}`}>
            <div className="logo">
                {brand.logoUrl && <img src={brand.logoUrl} />}
                <h1>{brand.name}</h1>
            </div>
            <nav>
                {items.map(i => (
                    <NavItem key={i.id} {...i} open={open === i.id} setOpen={setOpen}/>
                ))}
            </nav>
        </header>
    )
}

export default Navbar
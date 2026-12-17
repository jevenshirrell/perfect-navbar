import { useEffect, useRef } from 'react'
import SubMenu from './SubMenu'

const NavItem = ({id, label, href, children=null, open, setOpen}) => {
    const container = useRef(null)
    
    useEffect(() => {
        if (!open) return

        const handleOutsideClick = (e) => {
            if (container.current && !container.current.contains(e.target)) {
                setOpen("")
            }
        }

        document.addEventListener("pointerdown", handleOutsideClick)
        return () => document.removeEventListener("pointerdown", handleOutsideClick)
    }, [open, setOpen])

    return (
        <div className='navItem' ref={container}>
            <a href={href} onClick={() => setOpen(open ? "" : id)}>
                {label}{children && (open ? '▴' : '▾')}
            </a>
            {children && open && (
                <ul aria-expanded={open}>
                    {children.map(c => <SubMenu key={c.id} {...c} />)}
                </ul>
            )}
        </div>
    )
}

export default NavItem
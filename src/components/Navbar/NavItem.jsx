import {useState} from 'react'
import SubMenu from './SubMenu'

const NavItem = ({label, href, children=null}) => {
    const [open, setOpen] = useState(false)

    function toggleOpen() {
        setOpen(!open)
    }

    return (
        <div className='navItem'>
            <a href={href} onClick={toggleOpen}>{label}{children && `${open ? '▴' : '▾'}`}</a>
            {(children && open) && 
                <ul>
                    {children.map(c => (
                        <SubMenu key={c.id} {...c} />
                    ))}
                </ul>
            }
        </div>
    )
}

export default NavItem
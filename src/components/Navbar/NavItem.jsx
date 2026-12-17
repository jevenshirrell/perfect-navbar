import SubMenu from './SubMenu'

const NavItem = ({id, label, href, children=null, open, setOpen}) => {
    return (
        <div className='navItem'>
            <a href={href} onClick={() => setOpen(open ? "" : id)}>{label}{children && `${open ? '▴' : '▾'}`}</a>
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
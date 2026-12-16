import React from 'react'

const SubMenu = ({label, href}) => {
  return (
    <li>
        <a className='subMenu' href={href}>{label}</a>
    </li>
  )
}

export default SubMenu
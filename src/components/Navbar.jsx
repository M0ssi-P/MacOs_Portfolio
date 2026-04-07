import React from 'react'
import { navIcons, navLinks } from '@constants'
import dayjs from 'dayjs'

const Navbar = () => {
  return (
    <nav>
        <div>
            <img src="/images/logo.svg" alt="logo" srcset="" />
            <p className="font-bold">Pacifique's Portfolio</p>

            <ul>
                {
                    navLinks.map(({id, name}) => (
                        <li key={id}>
                            <p>{name}</p>
                        </li>
                    ))
                }
            </ul>
        </div>
        <div>
            <ul>
                {
                    navIcons.map(({id, img}) => (
                        <li key={id}>
                            <img className='icon-hover' src={img} alt={`icon-${id}`} srcset="" />
                        </li>
                    ))
                }
            </ul>

            <time>{dayjs().format('ddd MMM D h:mm A')}</time>
        </div>
    </nav>
  )
}

export default Navbar
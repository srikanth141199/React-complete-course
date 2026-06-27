import React, { useRef, useState } from 'react'
import {links,social} from './data'
import { FaBars } from 'react-icons/fa'
import logo from './logo.svg'

const Navbar = () => {
    const [showLinks,setshowLinks] = useState(false);

    const linksContainerRef = useRef(null)
    const linksRef = useRef(null)

    const HandleToggle = () => {
        setshowLinks(!showLinks)
    }


    const linksStyle = {
        height : showLinks? `${linksRef.current.getBoundingClientRect().height}px` :'0px',
    }

  return (
    <nav>
        <div className="nav-centre">
            <div className="nav-header">
                <img src={logo} className='logo' alt="logo" />
                <button className='nav-toggle' onClick={HandleToggle}><FaBars/></button>
            </div>
            <div className='links-container' style={linksStyle} ref={linksContainerRef}>
                <ul className="links" ref={linksRef}>
                    {links.map((link)=>{
                        const {id, url,text} = link
                        return(
                            <li key={id}>
                                <a href={url}>{text}</a>
                            </li>
                        )
                    })}
                </ul>
            </div>
            <ul className='social-icons'>
                {social.map((socialIcon) => {
                    const { id, url, icon } = socialIcon;
                    return (
                    <li key={id}>
                        <a href={url}>{icon}</a>
                    </li>
                    );
                })}
            </ul>
        </div>
    </nav>
  )
}

export default Navbar
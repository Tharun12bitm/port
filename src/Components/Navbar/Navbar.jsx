import React from 'react'
import './Navbar.css'
import logo from '../../assets/hero.png'
import underline from '../../assets/nav_underline.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import menu_open from '../../assets/menu_open.svg'
import menu_close from '../../assets/menu_close.svg'
const Navbar = () => {

  const [menu, setMenu] = React.useState("home")
  const [isOpen, setIsOpen] = React.useState(false)
  const openMenu = () => setIsOpen(true)
  const closeMenu = () => setIsOpen(false)

  // prevent body scroll while mobile menu is open
  React.useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = prev }
  }, [isOpen])

  return (
    <div className="navbar">

        <img src={logo} alt="" width={200} />
        {/* show open icon when closed, close icon when open */}
        {!isOpen && (
          <img className="nav-mob-open" src={menu_open} alt="nav-mob-open" onClick={openMenu} />
        )}
        {isOpen && (
          <img className="nav-mob-close" src={menu_close} alt="nav-mob-close" onClick={closeMenu} />
        )}
        <ul className={`nav-menu ${isOpen ? 'open' : ''}`}>
            <li> <AnchorLink className='anchor-link' offset={50} href='#home'><p onClick={()=>{setMenu("home"); closeMenu();}}>Home</p></AnchorLink>{menu === "home"? <img src={underline} alt=''/> : <></>}</li>
            <li> <AnchorLink className='anchor-link' offset={50} href='#about'><p onClick={()=>{setMenu("about"); closeMenu();}}>About me</p></AnchorLink>{menu === "about"? <img src={underline} alt=''/> : <></>}</li>
            <li> <AnchorLink className='anchor-link' offset={50} href='#services'> <p onClick={()=>{setMenu("services"); closeMenu();}}>Services</p></AnchorLink>{menu === "services"? <img src={underline} alt=''/> : <></>}</li>
            <li>  <AnchorLink className='anchor-link' offset={50} href='#work'> <p onClick={()=>{setMenu('work'); closeMenu();}}>Portfolio</p></AnchorLink>{menu === 'work'? <img src={underline} alt=''/> : <></>}</li>
            <li> <AnchorLink className='anchor-link' offset={50} href='#contact'> <p onClick={()=>{setMenu("contact"); closeMenu();}}>Contact</p></AnchorLink> {menu === "contact"? <img src={underline} alt=''/>:<></>}</li>
        </ul>
        <div className="nav-connect">
          <AnchorLink className='anchor-link' offset={50} href='#contact'>
            connect with me
            </AnchorLink>
        </div>
        {/* overlay to dim background and allow clicking to close menu on mobile */}
        {isOpen && <div className="nav-overlay" onClick={closeMenu} />}
      
    </div>
  )
}

export default Navbar

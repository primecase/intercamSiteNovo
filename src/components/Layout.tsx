import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'
import WhatsappFloat from './WhatsappFloat'

export default function Layout() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const alvo = hash ? document.getElementById(hash.slice(1)) : null
    if (alvo) alvo.scrollIntoView({ behavior: 'smooth', block: 'center' })
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return (
    <>
      <Navbar key={pathname} />
      <main>
        <Outlet />
      </main>
      <Footer />
      <WhatsappFloat />
    </>
  )
}

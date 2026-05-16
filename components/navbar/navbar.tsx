import Link from "next/link"
import Image from "next/image"
import NavLink from "@/components/navbar/navlink";


const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-white shadow-sm z-20">
        <div className="max-w-screen-xl mx-auto flex flex-wrap items-center justify-between p-4">
          <Link href="/">
            <Image src="/logo.png" alt="Logo" width={128} height={49} priority style={{ width: "auto", height: "auto" }} />
          </Link>
          <NavLink/>
        </div>
    </nav>
  )
}
export default Navbar

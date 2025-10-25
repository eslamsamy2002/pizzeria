import { Link, useNavigate } from "react-router-dom"

export default function LinkButton({children, to}) {
const classname='text-sm sm:text-base text-blue-800 hover:text-blue-900 hover:underline'
const navigate = useNavigate()
if (to==="-1") return <button 
className={classname}
 onClick={() => navigate(-1)}>{children}</button>
  return (
    <Link to ={to} 
    className={classname}
    >
      {children}
    </Link>
  )
}

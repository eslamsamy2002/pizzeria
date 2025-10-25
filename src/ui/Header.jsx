import { Link } from "react-router-dom";
import Logo from "../../public/1.png";
import SearchOrder from "../features/order/SearchOrder";
import UserName from "../features/user/UserName";

export default function Header() {
  return (
    <div className="flex justify-between bg-yellow-400/0 uppercase py-3 px-4 border-b border-stone-200
     sm:px-6 items-center">
      <div className="flex items-center">
        <Link to="/"><img src={Logo} alt="Logo" className="w-[50px] -z-50 md:w-[120px] " /></Link>
         <Link className="tracking-widest" to="/">
        <span className="text-l md:text-2xl">Pizzeria</span>
      </Link>
      </div> <SearchOrder />
      <span className="mb-4"><UserName /></span>
      
     
      
    </div>
  );
}

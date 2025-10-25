import Header from './Header';
import BgImage from "../../public/biryani_cover.jpg";
import CartOverview from '../features/cart/CartOverview';
import { Outlet, useNavigation } from 'react-router-dom';
import Loading from './Loading';
export default function AppLayout() {
   const navigation = useNavigation()
   const isLoading = navigation.state === "loading"
  //  const isLoading =true
   const bgStyle = {
     backgroundImage: `url(${BgImage})`,
     backgroundRepeat: "no-repeat",
     backgroundSize: "cover",
     backgroundPosition: "center",
   };
  return (
    <div style={bgStyle} className="overflow-x-hidden ">
      <div  className='grid h-screen 
    grid-rows-[auto_1fr_auto] bg-slate-100/50  backdrop-blur-3xl'>
        {isLoading&&<Loading/>}
            


        <Header/>
        <div className='overflow-scroll overflow-x-hidden '>
          <main ><Outlet/></main>          
        </div>
        
        <CartOverview/>
    </div>
    </div>
    
  )
}

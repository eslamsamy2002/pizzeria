import Lottie from "lottie-react";
import l from "../../public/Pizza.json";
export default function Loading() {
  return (
    <div className="absolute inset-0 bg-slate-200/20
     backdrop-blur-sm flex items-center justify-center">
    <div className=" ">
        
          <Lottie
            animationData={l}
            className="w-[300px] z-50"
          />
        
    </div>
    </div>
    
  )
}

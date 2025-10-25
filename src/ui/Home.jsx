import React from "react";
import { useSelector } from "react-redux";
import CreateUser from "./../features/user/CreateUser";
import Button from "./Button";

import BiryaniImg1 from "../../public/pizza3.png";
import BiryaniImg2 from "../../public/R.png";
import BiryaniImg3 from "../../public/555.png";
import Lottie from "lottie-react";
import l from "../../public/Chef.json";
import Testimonial from "./Testimonial";
import { useNavigation } from "react-router-dom";

function Home() {
  const username = useSelector((state) => state.user.username);
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";
  // hero logic
  const [imageId, setImageId] = React.useState(BiryaniImg1);

  const ImageList = [
    { id: 1, img: BiryaniImg1 },
    { id: 2, img: BiryaniImg2 },
    { id: 3, img: BiryaniImg3 },
  ];

  return (
    <>
      {" "}
      <div className="min-h-[600px] flex items-center justify-center bg-gray-100 border-2 border-slate-300 bg-transparent -z-50">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 container">
          {/* LEFT CONTENT */}
          <div className="flex flex-col justify-center text-center md:text-left">
            <h1 className="mb-8 text-xl text-stone-700 font-semibold md:text-4xl ">
              The best pizza.
              <br />
              <span className="text-yellow-700">
                Straight out of the oven, straight to you.
              </span>
            </h1>
             <div className=" sm:mb-32">
              {username === "" ? (
              <CreateUser />
            ) : (
              <div className="sm:mb-20"><Button type="primary" to="/menu">
                Continue ordering, {username}
              </Button>
                </div>
            )}
            </div>
          
          </div>
          {/* RIGHT HERO */}
          <div className="flex justify-center items-center gap-0 sm:gap-4 relative ">
            {/* Lottie animation */}
            <div className="flex-shrink-0  -z-10">
              <Lottie
                animationData={l}
                className="w-[320px] sm:w-[400px] md:w-[450px] lg:w-[600px]  -z-10"
              />
            </div>
              <div>
                
              </div>
            {/* main rotating pizza */}
            <img
              src={imageId}
              alt="selected food"
              className="max-w-[100px] mr-2 sm:max-w-[160px] md:max-w-[200px] lg:max-w-[260px] -z-50 -translate-x-8  spin "
            />

            {/* thumbnails stacked vertically */}
            <div
              className={`flex flex-col  bg-slate-100/50 p-1 sm:p-2 mr-20 md:mr-16  rounded-full  ${
                isLoading ? "-z-10" : ""
              }`}
            >
              {ImageList.map((item) => (
                <img
                  key={item.id}
                  src={item.img}
                  onClick={() =>
                    setImageId(
                      item.id === 1
                        ? BiryaniImg1
                        : item.id === 2
                          ? BiryaniImg2
                          : BiryaniImg3
                    )
                  }
                  alt="biryani img"
                  className="max-w-[50px] h-[50px] sm:max-w-[70px] sm:h-[70px] object-contain rounded-lg cursor-pointer duration-200"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <Testimonial />
    </>
  );
}

export default Home;  
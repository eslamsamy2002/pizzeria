import Slider from "react-slick";
import { useNavigation } from "react-router-dom";

const testimonialData = [
  {
    id: 1,
    name: "Oliver Smith",
    text: "Tried their BBQ Chicken pizza and it blew my mind — smoky, cheesy, and perfectly baked. One of the best pizza places I’ve ever been to!",
    img: "https://randomuser.me/api/portraits/men/33.jpg",
  },
  {
    id: 2,
    name: "Michael Johnson",
    text: "Best pizza spot in town! Their BBQ Chicken pizza is out of this world — juicy chicken, smoky sauce, and just the right amount of cheese. Highly recommend it!",
    img: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 3,
    name: "James Wilson",
    text: "Their Pepperoni pizza is top-notch! The cheese stretch was unreal, and the smoky pepperoni added that perfect kick. Highly recommend!",
    img: "https://randomuser.me/api/portraits/men/51.jpg",
  },
  {
    id: 4,
    name: "David Lee",
    text: "I tried their Buffalo pizza and wow — spicy, cheesy, and full of flavor! The crust was fluffy on the inside and crispy on the outside. Definitely a must-try!",
    img: "https://randomuser.me/api/portraits/men/84.jpg",
  },
];

const Testimonial = () => {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    cssEase: "linear",
    pauseOnHover: true,
    pauseOnFocus: true,
  };

  return (
    <div
      data-aos="fade-up"
      data-aos-duration="300"
      className={`py-5 relative transition-all duration-300 ${
        isLoading ? "-z-20 opacity-80" : "z-0"
      }`}
    >
      <div className="container mx-auto mt-0 sm:mt-11">
        <div className="text-center mb-6 max-w-[400px] mx-auto">
          <p className="text-base text-slate-800  font-bold bg-clip-text sm:text-2xl bg-gradient-to-r from-primary to-secondary">
            What Our Customers Say 🍕
          </p>
        </div>

        <div
          data-aos="zoom-in"
          data-aos-duration="300"
          className="grid grid-cols-1 max-w-[600px] mx-auto gap-6"
        >
          <Slider {...settings}>
            {testimonialData.map((data) => (
              <div key={data.id}>
                <div className="flex flex-col justify-center items-center gap-4 text-center shadow-lg p-2 sm:p-4 mx-4 rounded-2xl dark:bg-gray-800 bg-primary/10 relative">
                  <img
                    className="rounded-full block mx-auto w-20 h-20 object-cover border-4 border-primary"
                    src={data.img}
                    alt={data.name}
                  />
                  <p className="text-gray-200 text-sm italic leading-relaxed">
                    “{data.text}”
                  </p>
                  <h1 className="text-lg sm:text-xl text-yellow-400 font-semibold">
                    {data.name}
                  </h1>
                  <p className="text-white/20 text-9xl font-serif absolute bottom-36 right-2">
                    ,,
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;

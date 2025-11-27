import { Link } from "react-router-dom";
import discover from "../../assets/discover2.jpg";

const FeaturedCollection = () => {
  return (
    <section className="py-16 px-4 lg:px-0">
      <div className="container mx-auto flex flex-col-reverse lg:flex-row items-center bg-[#f1f5f1] rounded-3xl">
        {/* content in the left */}
        <div className="lg:w-1/2 p-8 text-center lg:text-left">
          <h2 className="text-lg  text-[#10120f]">Performance and Comfort</h2>
          <h2 className="text-4xl lg:text-5xl font-semibold mb-6 text-[#10120f] uppercase">
            built for the trail
          </h2>
          <p className="text-lg text-[#242826] mb-6">
            Explore the outdoors with gear designed for durability, comfort, and
            style. Every adventure starts here.
          </p>
          <Link
            to="/collections/all"
            className="bg-[#10120f] text-white px-6 py-3 rounded-lg text-lg hover:bg-[#242826]"
          >
            Shop Now
          </Link>
        </div>

        {/* content in the right */}
        <div className="lg:w-1/2">
          <img
            src={discover}
            alt="discover co"
            className="w-full h-[600px] object-cover lg:rounded-tr-3xl lg:rounded-br-3xl"
          />
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;

import { Link } from "react-router-dom";
import mensCollectionImage from "..//..//assets/men-section.jpg";
import womensCollectionImage from "..//..//assets/women-section.jpg";
const GenderCollectionSection = () => {
  return (
    <section className="py-16 px-4 lg:px-0">
      <div className="container mx-auto flex flex-col md:flex-row gap-8">
        {/* women's collection  */}
        <div className="relative flex-1">
          <img
            src={womensCollectionImage}
            alt="women's collection"
            className="w-full h-[700px] object-cover"
          />
          <div className="absolute bottom-8 left-8  p-4">
            <h2 className="text-2xl font-bold text-white mb-3 uppercase">
              women's collection
            </h2>
            <Link
              to="/collections/all?gender=Women"
              className="bg-white text-black px-6 py-2 rounded-sm text-lg"
            >
              shop now
            </Link>
          </div>
        </div>
        {/* men's collection */}
        <div className="relative flex-1">
          <img
            src={mensCollectionImage}
            alt="men's collection"
            className="w-full h-[700px] object-cover"
          />
          <div className="absolute bottom-8 left-8  p-4">
            <h2 className="text-2xl font-bold text-white mb-3 uppercase">
              men's collection
            </h2>
            <Link
              to="/collections/all?gender=Men"
              className="bg-white text-black px-6 py-2 rounded-sm text-lg"
            >
              shop now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GenderCollectionSection;

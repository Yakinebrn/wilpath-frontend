import { FaYoutube } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io";
import { RiTwitterXLine } from "react-icons/ri";
import { FaPhoneAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="border-t py-12 border-gray-200">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 px-4 lg:px-8">
        <div>
          <h3 className="text-lg text-black mb-4">Newsletter</h3>
          <p className=" text-[#76787d]  mb-4">
            Receive updates on product drops, exclusive offers, events, and more
            - delivered right to your inbox.{" "}
          </p>
          <p className="font-medium text-sm text-[#4b4f52] mb-6">
            Sign up for our newsletter and get 10% off your first order.
          </p>
          {/* newsletter form */}
          <form className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="p-3 w-full text-sm border-t border-l border-b border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all"
              required
            />
            <button
              type="submit"
              className="bg-black text-white px-6 py-3 text-sm rounded-r-md hover:bg-[#242826] transition-all"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* links for the shop */}
        <div>
          <h3 className="text-lg text-black mb-4">Shop</h3>
          <ul className="space-y-2 text-[#4b4f52]">
            <li>
              <Link to="#" className="hover:text-[#242826] transition-colors">
                Women's Section
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-[#242826] transition-colors">
                Men's Section
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-[#242826] transition-colors">
                Footwear Section
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-[#242826] transition-colors">
                Equipment Section
              </Link>
            </li>
          </ul>
        </div>

        {/* support links */}
        <div>
          <h3 className="text-lg text-black mb-4">Support</h3>
          <ul className="space-y-2 text-[#4b4f52]">
            <li>
              <Link to="#" className="hover:text-[#242826] transition-colors">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-[#242826] transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-[#242826] transition-colors">
                FAQs
              </Link>
            </li>
            <li>
              <Link to="#" className="hover:text-[#242826] transition-colors">
                Features
              </Link>
            </li>
          </ul>
        </div>
        {/* social media */}
        <div>
          <h3 className="text-lg text-black mb-4">Follow Us</h3>
          <div className="flex items-center space-x-4 mb-6">
            <a
              href="https://www.youtube.com"
              target="blank"
              rel="noopener noreferrer"
              className="hover:text-[#242826]"
            >
              <FaYoutube className="h-4 w-5" />
            </a>
            <a
              href="https://www.instagram.com"
              target="blank"
              rel="noopener noreferrer"
              className="hover:text-[#242826]"
            >
              <IoLogoInstagram className="h-5 w-5" />
            </a>
            <a
              href="https://www.x.com"
              target="blank"
              rel="noopener noreferrer"
              className="hover:text-[#242826]"
            >
              <RiTwitterXLine className="h-4 w-4" />
            </a>
          </div>
          <p className="text-black">Call Us</p>
          <p className="cursor-pointer">
            <FaPhoneAlt className="inline-block mr-2 " />
            +213 6 61243672
          </p>
        </div>
      </div>
      {/* footer bottom */}
      <div className="container mx-auto mt-12 px-4 lg:px-0 border-t border-gray-200 pt-6">
        <p className="text-gray-500 text-sm tracking-tighter text-center">© 2025, YakineB. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

import React from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaMobile,
  FaPhone,
  FaTwitter,
} from "react-icons/fa";

const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="project"
      className="py-20 bg-dark-200"
    >
      {" "}
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-4">
          Get In<span className="text-purple">Touch</span>
        </h2>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">
          Have a project in mind or want to collaborate? Let's talk!
        </p>
        <div className="grid grid-cols-1  lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div>
            <form className="space-y-6">
              <div>
                <lable htmlFor="name" className="block text-gray-300 mb-2">
                  your name
                </lable>
                <input
                  type="text"
                  className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none"
                />
              </div>
              <div>
                <lable htmlFor="name" className="block text-gray-300 mb-2">
                  Email Address
                </lable>
                <input
                  type="text"
                  className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none"
                />
              </div>
              <div>
                <lable htmlFor="name" className="block text-gray-300 mb-2">
                  Your Message
                </lable>
                <textarea
                  type="text"
                  className="w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none"
                />
                <button
                  type="button"
                  className="w-full bg-purple-500 font-bold mt-6 px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition duration-700 cursor-pointer"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
          {/* above vala contact ka tha */}
          <div className="space-y-8">
            <div className="flex item-start">
              <div className="text-purple text-2xl mr-4">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Location</h3>
                <p className="text-gray-400">San Francisco, California</p>
              </div>
            </div>
            <div className="flex item-start">
              <div className="text-purple text-2xl mr-4">
                <FaEnvelope />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Email</h3>
                <p className="text-gray-400">hello@example.com</p>
              </div>
            </div>
            <div className="flex item-start">
              <div className="text-purple text-2xl mr-4">
                <FaMobile />
              </div>
              <div>
                <h3 className="text-lg font-semibold">Phone</h3>
                <p className="text-gray-400">+1 (555) 123-4567</p>
              </div>
            </div>
               <div className="pt-4">
            <h3 className="text-lg font-semibold mb-4">Follow me</h3>
            <div className="flex space-x-4">
              <a
                href=""
                className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white transition duration-300"
              >
                <FaGithub />
              </a>


              <a
                href=""
                className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white transition duration-300"
              >
                <FaTwitter />
              </a>


              <a
                href=""
                className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white transition duration-300"
              >
                <FaLinkedin />
              </a>


              <a
                href=""
                className="w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white transition duration-300"
              >
                <FaGithub />
              </a>
            </div>
          </div>
          </div>

       
        </div>
      </div>{" "}
    </motion.div>
  );
};

export default Contact;

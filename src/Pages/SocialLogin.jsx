import React from 'react';
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";


const SocialLogin = () => {
    return (
      <div>
        <h1 className="font-bold mb-5">Login With</h1>
        <div className="flex flex-col gap-3">
          <button className="btn w-full border border-gray-300 hover:bg-gray-50">
            <FcGoogle size={20} />
            Login With Google
          </button>
          <button className="btn w-full bg-gray-800 text-white hover:bg-gray-900">
            <FaGithub size={20} />
            Login With GitHub
          </button>
        </div>
      </div>
    );
};

export default SocialLogin;
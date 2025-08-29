// import React from "react";
// import { motion } from "framer-motion";
import { motion } from "framer-motion";

const BouncingLoader = () => {
  return (
    <div className="flex justify-center items-center space-x-2 w-[100hvw] h-[100vh]">
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="w-4 h-4 bg-blue-500 rounded-full"
          animate={{ x: [10, -15, 10] }}
          transition={{
            duration: 0.6,
            ease: "easeInOut",
            repeat: Infinity,
            // repeatDelay: 2,
            repeatDelay: i * 0.5,
          }}
        ></motion.div>
      ))}
    </div>
  );
};

export default BouncingLoader;

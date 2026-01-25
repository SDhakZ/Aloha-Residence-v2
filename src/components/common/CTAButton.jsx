import { useState } from "react";
import { motion } from "motion/react";

export default function CTAButton({
  text = "ENQUIRE NOW",
  href = "#",
  className = "",
}) {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <motion.a
      href={href}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className={`inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors text-base font-light tracking-widest cursor-pointer ${className}`}
    >
      {text}{" "}
      <motion.span
        animate={{ x: isHovering ? 6 : 0 }}
        transition={{ duration: 0.3 }}
      >
        →
      </motion.span>
    </motion.a>
  );
}

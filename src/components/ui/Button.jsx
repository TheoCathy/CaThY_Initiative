import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const variants = {
  primary: "bg-cathy-primary text-white border-2 border-cathy-primary shadow-glow-red",
  secondary:
    "bg-cathy-violet text-white border-2 border-cathy-violet shadow-glow-violet",
  outline:
    "bg-transparent text-white border-2 border-white/30 hover:border-cathy-aqua",
  ghost: "bg-white/10 text-white border-2 border-transparent",
};

export function Button({
  children,
  to,
  href,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
  disabled,
  ...rest
}) {
  const base =
    "inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-full text-lg font-bold focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-cathy-aqua";

  const classes = `${base} ${variants[variant]} ${className} ${
    disabled ? "opacity-40 pointer-events-none" : ""
  }`;

  const motionProps = {
    whileHover: disabled ? undefined : { y: -3 },
    whileTap: disabled ? undefined : { scale: 0.96 },
    transition: { type: "spring", stiffness: 400, damping: 20 },
  };

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link to={to} className={classes} {...rest}>
          {children}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a href={href} className={classes} {...motionProps} {...rest}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      {...motionProps}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
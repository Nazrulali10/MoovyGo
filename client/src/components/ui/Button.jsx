const Button = ({ children, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center  gap-1 text-white text-sm md:text-base bg-red-600 rounded-xl px-7 py-3 md:px-12 md:py-3 hover:bg-red-600 cursor-pointer hover:opacity-70 duration-300"
    >
      {children}
    </button>
  );
};

export default Button;



const LogButton = ({children,onClick}) => {
  return (
    <button onClick={onClick} className=" rounded-full md:flex hidden border border-gray-400 px-4 md:px-4 py-2 text-black text-xs md:text-sm dark:text-white  dark:hover:bg-white dark:hover:text-black transition duration-300">{children}</button>
  )
}

export default LogButton
import { useState } from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";
import LogInput from "./ui/LogInput";

const Login = () => {
  const [state, setState] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setShowLogin, axios, setauthUser } = useAppContext();

  const handleClick = async () => {
    try {
      const { data } = await axios.post(`/api/user/${state.replaceAll(" ","")}`, {
        name,
        email,
        password,
      }); 
      if (data.success) {
        setauthUser(data.user);
        toast.success(data.message);
        setShowLogin(false);
      } else {
        toast.error(data.message);
        console.log(data.message);
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.message);
    }
  };

  return (
    <div
      onClick={() => setShowLogin(false)}
      className="fixed right-0 left-0 top-0 bottom-0 z-30 items-center bg-black/50 flex"
    >
      <form
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
        }}
        className="flex flex-col gap-4 m-auto  items-start p-8 py-12 w-80 sm:w-[352px] rounded-lg  border border-gray-200 bg-white dark:bg-neutral-950  dark:text-white text-black dark:border-none"
      >
        <p className="text-2xl  m-auto dark:text-white text-black">
          <span className="text-red-500 dark:text-red-600 ">User</span>{" "}
          {state === "login" ? "Login" : "Sign Up"}
        </p>
        <div className="w-full text-sm flex flex-col gap-4 ">
          {state === "sign up" && (
            <LogInput
              label="Name"
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
          )}
          <LogInput
            type="email"
            label="Email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
          <LogInput
            type="password"
            label="Password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
        </div>
        {state === "sign up" ? (
          <p className="text-sm">
            Already have account?{" "}
            <span
              onClick={() => setState("login")}
              className="text-red-500 dark:text-red-600 cursor-pointer"
            >
              click here
            </span>
          </p>
        ) : (
          <p className="text-sm">
            Create an account?{" "}
            <span
              onClick={() => setState("sign up")}
              className="text-red-500 dark:text-red-600 cursor-pointer"
            >
              click here
            </span>
          </p>
        )}
        <button
          onClick={handleClick}
          className="bg-red-500 hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 transition-all text-white w-full py-2 rounded-md cursor-pointer text-sm"
        >
          {state === "sign up" ? "Create Account" : "Login"}
        </button>
      </form>
    </div>
  );
};
export default Login;

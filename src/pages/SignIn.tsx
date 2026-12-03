import { useEffect, useState } from "react";
import { TextInput } from "flowbite-react";
import { HiMail, HiLockClosed } from "react-icons/hi";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaWhatsapp,
  FaUserPlus,
  FaHome,
  FaChevronDown,
} from "react-icons/fa";
//import { LiaChevronDownSolid } from "react-icons/lia";
import { useNavigate, Link } from "react-router-dom";
import {
  signInStart,
  signInSuccess,
  signInFailure,
} from "../redux/user/userSlice";
import { useDispatch, useSelector } from "react-redux";
import Icon from "../assets/Heros/icon.jpg"
import { UserProps } from "../Constants/PropsInventory";
//import Axios from "axios"
//import Header from "../components/Header";

function SignIn() {
  const [formData, setFormData] = useState({
    Email: "",
    Password: "",
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [visible, setVisible] = useState(false);

  const { loading, error, currentUser } = useSelector(
    (state:UserProps) => state.user,
  );

  //console.log(currentUser);
  useEffect(() => {
    if (currentUser) {
      if (!currentUser.IsComplete && currentUser.Role !== "admin") {
        navigate("/register");
      } else {
        navigate("/dashboard?tab=dash");
      }
    }
  }, [currentUser, navigate]);
  // onchange event handler
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  // onsubmit event handler
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    // Prevent default submit functionality
    e.preventDefault();

    // try statement for request to the backend
    try {
      // dispatch sign in start action
      dispatch(signInStart());
      
      // api request to sign in
      const res = await fetch(
        "https://auth.apexegdestudios.co.za/api/auth/login",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "accept": "application/json",
            "Content-Type": "application/json"
          },
          body: JSON.stringify(formData),
        },
      );

      // take response from the backend and convert it to JSON
      const data = await res.json();

      // if statement for when data is unsuccessful
      if (data.success === false) {
        // dispatch sign in failure action
        dispatch(signInFailure(data));
        setVisible(true);
        setTimeToExit();
        return;
      } else {
        if (!data.user.IsVerified) {
          dispatch(signInFailure({message: "Please verify your email to continue"}));
          setVisible(true);
          setTimeToExit();
          return 
        }
        // dispatch sign in pass action
        dispatch(signInSuccess(data.user));

        // if user is new and not admin
        console.log("data: ", data.user);
        
        if (!data.user.IsComplete && data.user.Role != "admin") {
          // navigate to user info form
          console.log("navigating");
          
          return navigate("/register");
          
          
        }
        
        // navigate to admin dashbord
        return navigate("/dashboard?tab=dash");
      }
    } catch (error) {
      dispatch(signInFailure(error));
      setVisible(true);
      setTimeToExit();
    }
  };
  const linkTree = (link: string) => {
    return window.open(link);
  }

  const setTimeToExit = () => {
    setTimeout(() => {
      setVisible(false);
    }, 3000);
  }

  //console.log("data: ", formData);
  
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center">
      <div className="main"></div>
      <div className="z-10 hidden w-[700px] rounded-[10px] border bg-white/80 p-[10px] shadow-lg backdrop-blur-md md:flex">
        <div className="trapzoid rounded-[8px] px-[8px]">
          <div className="flex items-center justify-between">
            <h1 className="mt-2 font-bebasNeue text-[36px] leading-none tracking-wider text-nightGreen">
              iLearnWeb
            </h1>
            <div className="flex items-center gap-[12px]">
              <button
                className="rounded-[8px] bg-gold px-[8px] py-[4px] font-popins text-[14px] font-bold  text-nightGreen shadow-sm shadow-ink"
                onClick={() => navigate("/signup")}
                //outline={true}
              >
                Sign up
              </button>
              <button
                className="rounded-[8px] bg-white px-[8px] py-[4px] font-popins text-[14px] font-bold  text-hoverGold shadow-sm shadow-ink"
                onClick={() =>
                  navigate("/")
                }
                //outline={true}
              >
                home
              </button>
            </div>
          </div>
        </div>
        <div className="flex w-[350px] flex-col items-center">
          <div className="mt-1.5 flex flex-row items-center justify-between gap-[100px]">
            <h1 className="ml-4 font-popins text-[20px] font-bold leading-none">Sompukwane</h1>
            <div className="flex cursor-pointer items-center gap-2 rounded-[8px] bg-nightGreen px-[8px] py-[4px] font-roboto text-[16px] font-semibold text-gold">
              <div className="size-3 rounded-full bg-textGray"></div>
              <p className="font-popins text-[14px]">eng</p>
              <FaChevronDown size={18} className="" />
            </div>
          </div>
          <div className="mt-[34px] w-[280px] items-center justify-center text-center">
            <div className="">
              <h1 className="font-popins text-[28px] font-bold leading-none text-ink">Hi, Friend!</h1>
              <p className="mt-2 font-popins text-[14px] leading-none">Welcome to iLearnWeb</p>
            </div>
            <form onSubmit={handleSubmit} className="mt-[34px] flex flex-col items-center justify-center gap-[8px] ">
              <TextInput
                id="Email"
                type="email"
                icon={HiMail}
                placeholder="Email"
                required
                disabled={loading}
                onChange={handleChange}
                className="w-full items-center font-roboto text-[14px]"
              />
              <TextInput
                id="Password"
                type="password"
                icon={HiLockClosed}
                placeholder="Password"
                required
                disabled={loading}
                onChange={handleChange}
                className="w-full items-center font-roboto text-[14px]"
              />
              
              <div className="flex w-full flex-col gap-[4px]">
                <button className="mt-3 w-full rounded-[8px] border-2 border-borderGray bg-white py-[6px] font-popins text-[14px] font-semibold uppercase text-red-700 transition-all duration-300 ease-in-out hover:border-red-700">
                Forgot Password
              </button>

              <button
                className="w-full cursor-not-allowed rounded-[8px] border-2 border-borderGray bg-nightGreen py-[6px] font-popins text-[14px] font-semibold uppercase text-hoverGold transition-all duration-300 ease-in-out hover:border-hoverGold"
                disabled={true}
                //type="submit"
              >
                {"Login with Google"}
              </button>
              <button
                className="w-full rounded-[8px] border-2 border-borderGray bg-gold py-[6px] font-popins text-[14px] font-semibold uppercase text-nightGreen transition-all duration-300 ease-in-out hover:border-nightGreen"
                disabled={loading}
                type="submit"
              >
                {loading ? "Loading..." : "Sign In"}
              </button>
              </div>

              <p className="font-popins text-[11px] font-medium text-textGray">
                I don't have an account,{" "}
                <Link to="/signup">
                  <span className="cursor-pointer font-popins text-[12px] font-semibold text-blue-600 underline">
                    Sign up
                  </span>
                </Link>
              </p>
              {visible && (
                <p className="relative mt-2 font-popins text-[14px] leading-none text-red-600 transition-all duration-300 ease-in-out">
                  {error.message}
                </p>
              )}
            </form>
            <div className="relative mt-8 flex flex-row items-center justify-center gap-4">
              <FaFacebook
                size={25}
                className="cursor-pointer text-blue-600"
                onClick={() => {
                  linkTree(
                    "https://web.facebook.com/profile.php?id=100083533804483",
                  );
                }}
              />
              <FaInstagram size={25} className="cursor-pointer text-pink-600" />
              <FaTwitter size={25} className="cursor-pointer text-sky-600" />
              <FaWhatsapp size={25} className="cursor-pointer text-green-600" />
            </div>
          </div>
        </div>

        {/** mobile log in */}
      </div>
      <div className="absolute flex w-[90%] flex-col gap-[10px] rounded-[10px] border bg-white/60 p-[10px] text-center shadow-md backdrop-blur-md md:hidden">
        <div className="size-[80px] self-center rounded-full bg-red-700">
          <img
            src={Icon}
            alt="icon"
            className="size-full rounded-full object-cover"
          />
        </div>
        <div className="absolute right-[6px]">
          <div className="absolute right-0 rounded-[10px] border bg-gradient-to-t from-purple-600 to-blue-600 p-[5px] text-white hover:from-cyan-600 hover:to-pink-600" onClick={() => navigate("/signup")}>
          <FaUserPlus size={20} />
        </div>
        <div className="absolute right-[40px] rounded-[10px] border bg-gradient-to-t from-cyan-400 to-blue-400 p-[5px] text-white hover:from-cyan-600 hover:to-pink-600" onClick={() => navigate("/")}>
          <FaHome size={20} />
        </div>
        </div>
        <div className="relative mb-[10px] flex h-fit flex-col items-center justify-center">
          <p className="font-popins text-[28px] font-semibold">iLearn-Web</p>
          <p className="absolute bottom-[-10px] text-center font-pacifico text-[12px]">learning made easy</p>
        </div>
        <div className="">
          <form className="flex flex-col gap-[8px]" onSubmit={handleSubmit}>
            <TextInput
              id="Email"
              type="email"
              icon={HiMail}
              placeholder="Email"
              required
              disabled={loading}
              onChange={handleChange}
              // eslint-disable-next-line tailwindcss/no-custom-classname
              className="disabled:open:*: w-full font-popins text-[16px] font-semibold uppercase md:hidden"
            />
            <TextInput
              id="Password"
              type="password"
              icon={HiLockClosed}
              placeholder="Password"
              required
              disabled={loading}
              onChange={handleChange}
              className="w-full font-popins text-[16px] font-semibold uppercase"
            />

            <div className="flex w-full flex-col gap-[4px]">
                <button className="mt-3 w-full rounded-[8px] border-2 border-borderGray bg-white py-[6px] font-popins text-[14px] font-semibold uppercase text-red-700 transition-all duration-300 ease-in-out hover:border-red-700">
                Forgot Password
              </button>

              <button
                className="w-full cursor-not-allowed rounded-[8px] border-2 border-borderGray bg-nightGreen py-[6px] font-popins text-[14px] font-semibold uppercase text-hoverGold transition-all duration-300 ease-in-out hover:border-hoverGold"
                disabled={true}
                //type="submit"
              >
                {"Login with Google"}
              </button>
              <button
                className="w-full rounded-[8px] border-2 border-borderGray bg-gold py-[6px] font-popins text-[14px] font-semibold uppercase text-nightGreen transition-all duration-300 ease-in-out hover:border-nightGreen"
                disabled={loading}
                type="submit"
              >
                {loading ? "Loading..." : "Sign In"}
              </button>
              </div>
            {visible && (
              <p className="relative top-[10px] text-xs text-red-600 transition-all duration-300 ease-in-out">
                {error.message}
              </p>
            )}
            <div className="relative mt-6 flex flex-row items-center justify-center gap-4 transition-all duration-300 ease-in-out">
              <FaFacebook
                size={25}
                className="cursor-pointer text-blue-600"
                onClick={() => {
                  linkTree(
                    "https://web.facebook.com/profile.php?id=100083533804483",
                  );
                }}
              />
              <FaInstagram size={25} className="cursor-pointer text-pink-600" />
              <FaTwitter size={25} className="cursor-pointer text-sky-600" />
              <FaWhatsapp size={25} className="cursor-pointer text-green-600" />
            </div>
          </form>
        </div>
        <div className=""></div>
      </div>
    </main>
  );
}

export default SignIn;
/**
 * <div className="main-child flex flex-col items-center gap-6 px-5 pt-10 md:flex-row md:pt-20">
        <div className="child w-full">
          <div className="">
            <h1 className="text-3xl font-bold">Welcome back, Friend!</h1>
          </div>
          <div className="">
            <p className="">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Rem
              perferendis natus ducimus exercitationem? Pariatur officiis
              accusamus unde, quam laudantium necessitatibus animi repellendus
              quasi totam possimus esse beatae atque cum delectus.
            </p>
            <p className="pt-2 text-teal-500">
              don't have an account?{" "}
              <Link
                to="/signup"
                className="text-blue-600 underline hover:text-blue-800"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
        <div className="child flex w-full flex-col gap-4 md:px-10">
          <h1 className="pb-2 text-center text-2xl font-bold uppercase">
            sign-in
          </h1>
          <div className="">
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              <TextInput
                id="Email"
                type="email"
                icon={HiMail}
                placeholder="Email"
                required
                onChange={handleChange}
              />
              <TextInput
                id="Password"
                type="password"
                icon={HiLockClosed}
                placeholder="Password"
                required
                onChange={handleChange}
              />

              <Button
                gradientDuoTone="tealToLime"
                className="uppercase"
                disabled={loading}
                type="submit"
              >
                {"forgot password"}
              </Button>
              <Button
                gradientDuoTone="pinkToOrange"
                className="uppercase"
                disabled={loading}
                type="submit"
                outline={true}
              >
                {loading ? "Loading..." : "Sign In"}
              </Button>
            </form>
          </div>
          <div className="">
            <p className="font-serif text-sm italic text-red-700">
              {error ? error.message : ""}
            </p>
          </div>
        </div>
      </div>
 */

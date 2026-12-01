import React, { useEffect, useState } from "react";
//import { TextInput, Button } from "flowbite-react";
//import { HiMail, HiUser, HiLockClosed } from "react-icons/hi";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { RiBookOpenLine } from "react-icons/ri";
import { FaArrowLeft } from "react-icons/fa";
import hero from "../assets/Heros/hero.jpg";
import { FaIdBadge, FaLock, FaPhone, FaUser } from "react-icons/fa6";
import { IoMail } from "react-icons/io5";

function SignUp() {
  const [formData, setFormData] = useState<Record<string, string>>({
    Password: "",
    ConfirmPassword: "",
  });
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<boolean>(false);
  const [message, setMessage] = useState<string>("");
  const navigate = useNavigate();
  const { currentUser } = useSelector((state: RootState) => state.user);
  useEffect(() => {
    if (currentUser) {
      navigate("/dashboard?tab=dash");
    }
  }, [currentUser, navigate]);

  // onchange event handler
  const handleChange = (e: React.FormEvent) => {
    const target = e.target as HTMLInputElement;
    setFormData({ ...formData, [target.id]: target.value });
  };

  // onsubmit event handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (formData.Password !== confirmPassword) {
        setError(true);
        setMessage("Passwords do not match");
        return;
      }
      setLoading(true);
      setError(false);
      const res = await fetch(
        "https://auth.apexegdestudios.co.za/api/auth/register",
        {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        },
      );
      const data = await res.json();
      if (data.success === false) {
        setLoading(false);
        setError(true);
        setMessage(data.message);
        return;
      }
      setLoading(false);
      setError(false);
      navigate("/signin");
    } catch (error) {
      setError(true);
      setLoading(false);
    }
  };
  console.log("data:", formData);

  return (
    // eslint-disable-next-line tailwindcss/no-custom-classname
    <div className="parent scroll-container h-screen min-h-0 w-full overflow-y-auto bg-lightBlue/30 px-[20px] pb-[80px]">
      <div className="mx-auto rounded-[8px] lg:w-[1156px]">
        <div className="flex w-full items-center justify-between py-[24px]">
          <div
            onClick={() => navigate("/")}
            className="flex w-fit cursor-pointer items-center gap-2"
          >
            <div className="flex size-[40px] items-center justify-center rounded-[6px] bg-nightGreen text-gold">
              <RiBookOpenLine size={20} className="" />
            </div>
            <div className="">
              <h1 className="font-bebasNeue text-[24px] leading-none text-nightGreen">
                iLearn web
              </h1>
              <h3 className="font-popins text-[11px] text-textGray">
                Sompukwane
              </h3>
            </div>
          </div>
          <div
            onClick={() => navigate("/#department")}
            className="flex cursor-pointer items-center gap-2.5 leading-none text-textGray"
          >
            <FaArrowLeft size={16} />
            <p className="font-popins text-[14px] ">Back to website</p>
          </div>
        </div>
        <div className="grid h-fit min-h-0 grid-cols-1 rounded-[8px] bg-white shadow-lg shadow-borderGray lg:grid-cols-2">
          <div className="relative hidden rounded-l-[8px] lg:inline-block">
            <img
              src={hero}
              alt="hero"
              className="size-full rounded-l-[8px] object-cover"
            />
            <h1 className="absolute left-4 top-4 rounded-[8px] bg-lightBlue px-[8px] py-[4px] font-bebasNeue text-[30px] leading-none">
              Ilearn
            </h1>
            <div className="absolute inset-0 rounded-l-[8px] bg-gradient-to-t from-nightGreen via-nightGreen/30 to-transparent" />
            <div className="absolute bottom-[32px] px-[32px]">
              <div className="flex w-fit items-center gap-[8px] rounded-[8px] border border-textGray bg-transparent p-2 font-popins tracking-[0.02em] text-white backdrop-blur-md">
                <div className="size-[10px] rounded-full bg-hoverGold" />
                <p className="text-[12px] font-semibold">
                  Better learners, brighter futures
                </p>
              </div>
              <div className="">
                <h1 className="mt-[8px] font-bebasNeue text-[70px] leading-none text-white">
                  A stronger school community starts here.
                </h1>
              </div>
              <p className="font-popins text-[14px] text-borderGray">
                Join your school on iLearn and bring learning, people, and
                progress together.
              </p>
            </div>
          </div>

          <div className="rounded-r-[8px] border border-borderGray p-[20px] lg:p-[32px]">
            <div className="lg:px-[32px]">
              <h3 className="font-popins text-[11px] font-bold uppercase leading-none text-hoverGold">
                Join the school community
              </h3>
              <h1 className="mt-[8px] font-bebasNeue text-[56px] uppercase leading-none text-nightGreen">
                Create your account
              </h1>
              <p className="mt-[10px] font-popins text-[14px] leading-none text-textGray">
                Set up your details to get started with iLearn.
              </p>
            </div>
            <form
              onSubmit={handleSubmit}
              className="mt-[24px] flex flex-col gap-[18px] lg:px-[36px]"
            >
              <div className="relative flex flex-col gap-[6px]">
                <label
                  htmlFor="FirstName"
                  className="font-popins text-[12px] font-semibold leading-none"
                >
                  First Name
                </label>
                <input
                  type="text"
                  required
                  id="FirstName"
                  className="h-[44px] w-full rounded-[8px] border-borderGray pl-[33px] font-popins text-[16px] text-textGray shadow-sm shadow-borderGray"
                  placeholder="First Name"
                  onChange={handleChange}
                />
                <FaUser
                  size={18}
                  className="absolute left-2 top-[30px]"
                  color="#5f6d65"
                />
              </div>

              <div className="relative flex flex-col gap-[6px]">
                <label
                  htmlFor="LastName"
                  className="font-popins text-[12px] font-semibold leading-none"
                >
                  Last Name
                </label>
                <input
                  type="text"
                  required
                  id="LastName"
                  className="h-[44px] w-full rounded-[8px] border-borderGray pl-[33px] font-popins text-[16px] text-textGray shadow-sm shadow-borderGray"
                  placeholder="Last Name"
                  onChange={handleChange}
                />
                <FaUser
                  size={18}
                  className="absolute left-2 top-[30px]"
                  color="#5f6d65"
                />
              </div>

              <div className="relative flex flex-col gap-[6px]">
                <label
                  htmlFor="email"
                  className="font-popins text-[12px] font-semibold leading-none"
                >
                  Email
                </label>
                <input
                  type="email"
                  required
                  id="email"
                  className="h-[44px] w-full rounded-[8px] border-borderGray pl-[33px] font-popins text-[16px] text-textGray shadow-sm shadow-borderGray"
                  placeholder="Email"
                  onChange={handleChange}
                />
                <IoMail
                  size={18}
                  className="absolute left-2 top-[30px]"
                  color="#5f6d65"
                />
              </div>

              <div className="relative flex flex-col gap-[6px]">
                <label
                  htmlFor="IdNumber"
                  className="font-popins text-[12px] font-semibold leading-none"
                >
                  Id Number
                </label>
                <input
                  type="number"
                  required
                  id="IdNumber"
                  className="h-[44px] w-full rounded-[8px] border-borderGray pl-[33px] font-popins text-[16px] text-textGray shadow-sm shadow-borderGray"
                  placeholder="ID Number"
                  onChange={handleChange}
                />
                <FaIdBadge
                  size={18}
                  className="absolute left-2 top-[30px]"
                  color="#5f6d65"
                />
              </div>

              <div className="relative flex flex-col gap-[6px]">
                <label
                  htmlFor="PhoneNumber"
                  className="font-popins text-[12px] font-semibold leading-none"
                >
                  Phone Number
                </label>
                <input
                  type="number"
                  required
                  id="Phone"
                  className="h-[44px] w-full rounded-[8px] border-borderGray pl-[33px] font-popins text-[16px] text-textGray shadow-sm shadow-borderGray"
                  placeholder="PhoneNumber"
                  onChange={handleChange}
                />
                <FaPhone
                  size={18}
                  className="absolute left-2 top-[30px]"
                  color="#5f6d65"
                />
              </div>

              <div className="flex items-center gap-[12px]">
                <div className="relative flex flex-col gap-[6px]">
                  <label
                    htmlFor="Password"
                    className="font-popins text-[12px] font-semibold leading-none"
                  >
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    id="Password"
                    className="h-[44px] w-full rounded-[8px] border-borderGray pl-[33px] font-popins text-[16px] text-textGray shadow-sm shadow-borderGray"
                    placeholder="Password"
                    onChange={handleChange}
                  />
                  <FaLock
                    size={18}
                    className="absolute left-2 top-[30px]"
                    color="#5f6d65"
                  />
                </div>

                <div className="relative flex flex-col gap-[6px]">
                  <label
                    htmlFor="ConfirmPassword"
                    className="font-popins text-[12px] font-semibold leading-none"
                  >
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    required
                    id="ConfirmPassword"
                    className="h-[44px] w-full rounded-[8px] border-borderGray pl-[33px] font-popins text-[16px] text-textGray shadow-sm shadow-borderGray"
                    placeholder="Confirm Password"
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <FaLock
                    size={18}
                    className="absolute left-2 top-[30px]"
                    color="#5f6d65"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="h-[40px] w-full rounded-[8px] bg-gold font-popins text-[18px] font-bold text-ink transition-all duration-300 ease-in-out hover:bg-hoverGold"
              >
                {loading ? "Creating..." : "Create Account"}
              </button>
              {error && (
                <div className="font-popins text-[12px] text-red-700">
                  {message}
                </div>
              )}
            </form>

            <hr className="mt-5 border border-borderGray lg:mx-[36px]" />

            <p className="mt-4 text-center font-popins text-[11px] text-textGray">
              Creating an account does not assign school permissions in this
              preview.
            </p>
            <Link
              to={"/signin"}
              className="mt-3 flex items-center justify-center text-center text-[14px] font-bold text-ink hover:underline"
            >
              Return to signin
            </Link>
          </div>
        </div>
      </div>
      <p className="mt-6 text-center font-popins text-[11px] text-textGray">
        Sompukwane Secondary School · Powered by iLearn
      </p>
    </div>
  );
}

export default SignUp;

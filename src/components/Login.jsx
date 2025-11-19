import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";


const schema = yup.object().shape({
  email: yup
    .string()
    .email("Enter a valid email")
    .required("Email is required"),

  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});


export default function Login() {


  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const navigate = useNavigate();

  const onSubmit = (data) => {
    console.log("Login Data:", data);
    alert("Login Successful!");
    navigate("/");
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#737373] to-black p-4">
      <div className="bg-white rounded-[20px] shadow-xl w-full max-w-4xl grid md:grid-cols-2 overflow-hidden">

        {/* LEFT SIDE (same style as signup) */}
        <div
          className="hidden md:flex flex-col justify-center p-10 text-white bg-black/40"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <h1 className="text-4xl font-bold leading-tight">Welcome Back</h1>
          <p className="mt-4 text-lg">Login to continue your creative journey.</p>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="p-10">
          <h2 className="text-3xl font-bold text-center mb-8">Log In</h2>

          <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>

            {/* Email */}
            <input
              type="email"
              placeholder="Email address"
              className="w-full px-4 py-3 border rounded-lg focus:ring focus:ring-blue-300"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}

            {/* Password */}
            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-3 border rounded-lg focus:ring focus:ring-blue-300"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password.message}</p>
            )}

            {/* Remember */}
            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="w-4 h-4" />
                <span>Remember me</span>
              </label>

              <button className="text-blue-600 hover:underline">
                Forgot password?
              </button>
            </div>

            {/* Login Button */}
            <button
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-900 transition"
              type="submit"
            >
              Log in →
            </button>

            <div className="flex items-center gap-2 my-2">
              <div className="flex-1 border-t"></div>
              <span className="text-gray-500 text-sm">or</span>
              <div className="flex-1 border-t"></div>
            </div>

            <div className="flex justify-between">
              <p>Don't have an account?</p>
              <Link to="/signup" className="text-blue-600">
                Signup
              </Link>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
}

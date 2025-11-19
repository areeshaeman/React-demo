import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";

const Signup = () => {
  const navigate = useNavigate();

  // ----------------- YUP VALIDATION SCHEMA -----------------
  const validationSchema = Yup.object({
    firstName: Yup.string().trim().required("First name is required."),
    lastName: Yup.string().trim().required("Last name is required."),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required."),
    password: Yup.string()
      .min(6, "Password must be at least 6 characters")
      .required("Password is required."),
    acceptTerms: Yup.boolean()
      .oneOf([true], "You must accept Terms & Conditions."),
  });

  // ----------------- FORMIK FORM HANDLING -----------------
  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      acceptTerms: false,
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Form Submitted:", values);
      navigate("/home");
    },
  });

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#737373] to-black p-4">
      <div className="h-full bg-white rounded-[20px] shadow-xl w-full max-w-4xl grid md:grid-cols-2 overflow-hidden mt-10">

        {/* LEFT SIDE */}
        <div
          className="hidden md:flex flex-col justify-center p-10 bg-black/40 text-white"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=60')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <h1 className="text-4xl font-bold leading-tight">Create your Account</h1>
          <p className="mt-4 text-lg">Share your artwork and get projects!</p>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-10">
          <h2 className="text-3xl font-bold text-center mb-8">Sign Up</h2>

          <form className="space-y-4" onSubmit={formik.handleSubmit}>
            {/* FIRST NAME */}
            <input
              type="text"
              name="firstName"
              placeholder="First name"
              className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
              {...formik.getFieldProps("firstName")}
            />
            {formik.touched.firstName && formik.errors.firstName && (
              <p className="text-red-500 text-sm">{formik.errors.firstName}</p>
            )}

            {/* LAST NAME */}
            <input
              type="text"
              name="lastName"
              placeholder="Last name"
              className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
              {...formik.getFieldProps("lastName")}
            />
            {formik.touched.lastName && formik.errors.lastName && (
              <p className="text-red-500 text-sm">{formik.errors.lastName}</p>
            )}

            {/* EMAIL */}
            <input
              type="email"
              name="email"
              placeholder="Email address"
              className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
              {...formik.getFieldProps("email")}
            />
            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm">{formik.errors.email}</p>
            )}

            {/* PASSWORD */}
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
              {...formik.getFieldProps("password")}
            />
            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-sm">{formik.errors.password}</p>
            )}

            {/* TERMS & CONDITIONS */}
            <label className="flex items-center space-x-2 text-sm">
              <input
                type="checkbox"
                name="acceptTerms"
                className="w-4 h-4"
                checked={formik.values.acceptTerms}
                onChange={formik.handleChange}
              />
              <span>I accept Terms & Conditions</span>
            </label>
            {formik.touched.acceptTerms && formik.errors.acceptTerms && (
              <p className="text-red-500 text-sm">{formik.errors.acceptTerms}</p>
            )}

            {/* SUBMIT BUTTON */}
            <button
              className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-900 transition"
              type="submit"
            >
              Join us →
            </button>

            <div className="flex items-center gap-2 my-2">
              <div className="flex-1 border-t"></div>
              <span className="text-gray-500 text-sm">or</span>
              <div className="flex-1 border-t"></div>
            </div>

            <div className="flex justify-between">
              <p>Already have an account?</p>
              <Link to="/login" className="text-blue-600">
                Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;

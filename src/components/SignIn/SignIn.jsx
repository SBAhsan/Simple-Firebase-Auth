import {
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
} from "firebase/auth";
import React, { useRef, useState } from "react";
import { auth } from "../firebase/firebase.init";
import { Link } from "react-router";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const SignIn = () => {
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const emailRef = useRef();

  const handleSignIn = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    console.log(email, password);

    // reset
    setSuccess(false);
    setErrorMessage("");

    // sign in process
    signInWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result.user);
        if (!result.user.emailVerified) {
          alert("Please verify your email first");
        } else {
          setSuccess(true);
        }
      })
      .catch((error) => {
        console.log(error);
        setErrorMessage(error.message);
      });
  };

  // reset password
  const handleForgotPassword = () => {
    console.log(emailRef.current.value);

    const email = emailRef.current.value;

    setErrorMessage("");

    sendPasswordResetEmail(auth, email)
      .then(() => {
        alert("A reset email has been sent to your email address.");
      })
      .catch((error) => {
        setErrorMessage(error.message);
      });
  };

  return (
    <div className="card bg-base-100 w-full mx-auto mt-10 max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <h1 className="text-3xl font-bold">Sign in now!</h1>
        <form onSubmit={handleSignIn} className="form">
          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            className="input"
            ref={emailRef}
            placeholder="Email"
          />
          <label className="label mt-2">Password</label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              className="input"
              placeholder="Password"
              required
            />
            <button
              onClick={(e) => {
                e.preventDefault();
                setShowPassword(!showPassword)
              }}
              className="btn btn-xs absolute top-2 right-6"
            >
              {
                showPassword ? <FaEyeSlash /> : <FaEye />
              }
            </button>
          </div>
          <div onClick={handleForgotPassword}>
            <a className="link link-hover">Forgot password?</a>
          </div>
          <button className="btn btn-neutral mt-4">Sign In</button>
        </form>
        <p>
          New to our website? Please{" "}
          <Link to={"/signUp"} className="text-blue-600 underline">
            Sign Up
          </Link>
        </p>
        {errorMessage && <p className="text-red-500">{errorMessage}</p>}
        {success && <p className="text-green-500">Signed in successfully!</p>}
      </div>
    </div>
  );
};

export default SignIn;

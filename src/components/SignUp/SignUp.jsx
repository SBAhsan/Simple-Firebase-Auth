import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../firebase/firebase.init";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";

const SignUp = () => {
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignUp = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;
    const terms = e.target.terms.checked;

    console.log(email, password, terms);

    setSuccess(false);
    setErrorMessage("");

    // password validation
    // const passwordRegExp = /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{6,}/;

    // if(passwordRegExp.test(password) === false){
    //     setErrorMessage('Password must contain at least one digit, an uppercase letter, a lowercase letter and must be of 6 characters or longer')
    //     return;
    // }

    if (!/[A-Z]/.test(password)) {
      setErrorMessage("Password must contain at least an uppercase letter");
      return;
    } else if (!/[a-z]/.test(password)) {
      setErrorMessage("Password must contain at least a lowercase letter");
      return;
    } else if (!/\d/.test(password)) {
      setErrorMessage("Password must contain at least a digit");
      return;
    } else if (password.length < 6) {
      setErrorMessage("Password must of 6 characters or longer");
      return;
    }

    if(!terms){
        setErrorMessage('Please accept our terms & conditions.');
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        console.log(result.user);

        // email verification
            sendEmailVerification(auth.currentUser)
            .then(() => {
                setSuccess(true);
            })
      })
      .catch((error) => {
        console.log(error);
        // setErrorMessage(error.message)
      });
  };

  return (
    <div className="card bg-base-100 mx-auto mt-20 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <form onSubmit={handleSignUp}>
          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            className="input"
            placeholder="Email"
            required
          />
          <label className="label mt-2">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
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
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          
          <label className="label mt-2">
            <input type="checkbox" name="terms" className="checkbox w-5 h-5" />
            Accept terms and conditions
          </label>

          <br />
          <button className="btn btn-neutral mt-4">Sign Up</button>
        </form>
        <p className="mt-2">Already have an account? Please <Link className="text-blue-500 underline" to={'/SignIn'}>Sign In</Link></p>
        {errorMessage && <p className="text-red-500">{errorMessage}</p>}
        {success && <p className="text-green-500">Signed up successfully!</p>}
      </div>
    </div>
  );
};

export default SignUp;

import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../firebase/firebase.init";

const Login = () => {
  const [user, setUser] = useState(null);
  const provider = new GoogleAuthProvider();
  const githubProvider = new GithubAuthProvider();

  const handleGoogleSignIn = () => {
    console.log("Signed in successfully!");

    signInWithPopup(auth, provider)
      .then((result) => {
        console.log(result);
        setUser(result.user);
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const handleSignOut = () => {
    signOut(auth).then(() => {
        console.log("Signed out successfully");
        setUser(null);
    })
    .catch(error => {
        console.log(error);
    })
  } 

  const handleGithubSignIn = () => {
    signInWithPopup(auth, githubProvider)
    .then(result => {
        console.log(result.user);
        setUser(result.user);
    })
    .catch(error => {
        console.log(error);
    })
  }

  return (
    <div>
      <h2>Please Login</h2>
      {user ? (
        <button onClick={handleSignOut}>Sign Out</button>
      ) : (
        <>
        <button onClick={handleGoogleSignIn}>Sign in with Google</button>
        <button onClick={handleGithubSignIn}>Sign in with Github</button>
        </>
      )}

      {user && (
        <div>
          <h4>User name: {user.displayName}</h4>
          <p>Email: {user.email}</p>
        </div>
      )}
    </div>
  );
};

export default Login;

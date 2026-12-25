import { useRef, useState } from "react";
import Header from "./Header";
import { checkvalidationData } from "../utils/Validate.js";
import { auth } from "../utils/firebase.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser } from "./Redux/Store/UserSlice.js";

import { GUEST, setGuest } from "../utils/data.js";
import PosterWall from "./PosterWall";
export const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);
  const [Errormessage, setErrormessage] = useState(null);
  const [issigin, setsigin] = useState(true);

  const lookAround = () => {
    setGuest(true);
    dispatch(addUser(GUEST));
    navigate("/browse");
  };

  const HandleSignUP = () => {
    setsigin(!issigin);
  };

  const handelButtonClick = () => {
    const validationValue = checkvalidationData(
      email.current.value,
      password.current.value
    );
    setErrormessage(validationValue);
    if (validationValue) return;

    if (!issigin) {
      // Sign Up
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          const user = userCredential.user;
          if (user) {
            updateProfile(auth.currentUser, {
              displayName: name.current.value,
            })
              .then(() => {
                // After profile updated
                const { uid, email, displayName, photoURL } = auth.currentUser;
                dispatch(
                  addUser({
                    uid,
                    email,
                    displayName,
                    photoURL,
                  })
                );
              })
              .catch((error) => {
                setErrormessage(error.message);
              });
          }
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrormessage(`${errorCode} -- ${errorMessage}`);
        });
    } else {
      // Sign In
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          const user = userCredential.user;
          if (user) {
            const { uid, email, displayName, photoURL } = user;
            dispatch(
              addUser({
                uid,
                email,
                displayName,
                photoURL,
              })
            );
            navigate("/browse");
          }
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrormessage(`${errorCode} -- ${errorMessage}`);
        });
    }
  };

  return (
    <main className="door">
      <Header />
      <PosterWall />
      <form className="panel" onSubmit={(e) => { e.preventDefault(); handelButtonClick(); }}>
        <h1>Four lists of films and a trailer that starts by itself</h1>
        <button type="button" className="go" onClick={lookAround}>Look around as a guest</button>
        <p className="or">{issigin ? "Or sign in with an account you made here" : "Or create an account for this demo"}</p>

        {!issigin && <label>Full name<input ref={name} type="text" autoComplete="name" required /></label>}
        <label>Email<input ref={email} type="email" autoComplete="email" required /></label>
        <label>Password<input ref={password} type="password" autoComplete={issigin ? "current-password" : "new-password"} required /></label>
        {Errormessage && <p className="problem" role="alert">{Errormessage}</p>}
        <button className="quiet">{issigin ? "Sign in" : "Create account"}</button>
        <p>
          {issigin ? "No account yet? " : "Already registered? "}
          <button type="button" className="link" onClick={HandleSignUP}>{issigin ? "Create one" : "Sign in"}</button>
        </p>
        <p className="note">A practice project by Saikumar Chinthakayala. It is not connected to Netflix, so don't use your Netflix password here.</p>
      </form>
    </main>
  );
};

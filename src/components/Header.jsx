import { useEffect } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { auth } from "../utils/firebase";
import { GUEST, isGuest, setGuest } from "../utils/data";
import { addUser, removeUser } from "./Redux/Store/UserSlice";
import Wordmark from "./Wordmark";

const ROWS = ["Now Playing", "Popular", "Upcoming", "Top Rated"];

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);

  useEffect(
    () =>
      onAuthStateChanged(auth, (account) => {
        if (account) {
          const { uid, email, displayName, photoURL } = account;
          dispatch(addUser({ uid, email, displayName, photoURL }));
          navigate("/browse");
        } else if (isGuest()) {
          dispatch(addUser(GUEST));
          navigate("/browse");
        } else {
          dispatch(removeUser());
          navigate("/");
        }
      }),
    [dispatch, navigate]
  );

  const leave = async () => {
    setGuest(false);
    if (!user.guest) await signOut(auth);
    dispatch(removeUser());
    navigate("/");
  };

  return (
    <header className="top">
      <Wordmark />
      {user && (
        <>
          <nav aria-label="Film lists">
            {ROWS.map((row) => (
              <a key={row} href={"#" + row.toLowerCase().replace(" ", "-")}>{row}</a>
            ))}
          </nav>
          <div className="who">
            <span aria-hidden="true">{(user.displayName || user.email || "?")[0].toUpperCase()}</span>
            <button onClick={leave}>{user.guest ? "Leave" : "Sign out"}</button>
          </div>
        </>
      )}
    </header>
  );
};

export default Header;

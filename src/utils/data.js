// A visitor can look around without an account. The choice lasts until the tab is closed.
const KEY = "netflixgpt-guest";
export const GUEST = { uid: "guest", displayName: "Guest", guest: true };
export const isGuest = () => sessionStorage.getItem(KEY) === "1";
export const setGuest = (on) => (on ? sessionStorage.setItem(KEY, "1") : sessionStorage.removeItem(KEY));

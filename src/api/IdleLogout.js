import { useEffect } from "react";

function IdleLogout() {
  useEffect(() => {
    let timer;

    const logout = () => {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      alert("Session Expired");

      window.location.href = "/login";
    };

    const resetTimer = () => {
      clearTimeout(timer);

      timer = setTimeout(logout, 2 * 60 * 1000); // 2 minutes
    };

    window.addEventListener("mousemove", resetTimer);
    window.addEventListener("keypress", resetTimer);
    window.addEventListener("click", resetTimer);
    window.addEventListener("scroll", resetTimer);

    resetTimer();

    return () => {
      clearTimeout(timer);

      window.removeEventListener("mousemove", resetTimer);
      window.removeEventListener("keypress", resetTimer);
      window.removeEventListener("click", resetTimer);
      window.removeEventListener("scroll", resetTimer);
    };
  }, []);

  return null;
}

export default IdleLogout;

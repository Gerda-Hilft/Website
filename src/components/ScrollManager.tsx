import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

// Springt nach einem Seitenwechsel zum Abschnitt aus der Adresse (z. B. /#contact),
// sonst an den Seitenanfang. Bei "Zurück" bleibt die alte Position vom Browser erhalten.
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (navigationType !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key, navigationType]);

  return null;
};

export default ScrollManager;

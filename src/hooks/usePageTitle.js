import { useEffect } from "react";

const BRAND = "Charter Flight Services";

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title
      ? `${title} | ${BRAND}`
      : `${BRAND} | Helicopter & Private Jet Charter`;
  }, [title]);
}
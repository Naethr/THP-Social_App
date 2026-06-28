import { useEffect } from "react";
import { useSetAtom } from "jotai";
import { useLocation } from "react-router";
import { recordPageVisitAtom } from "../atoms/pwaAtoms";

const RouteVisitTracker = () => {
  const { pathname } = useLocation();
  const recordPageVisit = useSetAtom(recordPageVisitAtom);

  useEffect(() => {
    recordPageVisit(pathname);
  }, [pathname, recordPageVisit]);

  return null;
};

export default RouteVisitTracker;

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addLog } from "../redux/slices/logsSlice";
import { useLocation } from "react-router-dom";

export default function usePageLogger() {
  const location = useLocation();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(addLog({ type: "navigate", message: `Visited ${location.pathname}` }));
  }, [location, dispatch]);
}

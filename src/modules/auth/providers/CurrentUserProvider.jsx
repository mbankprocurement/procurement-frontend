import { useEffect } from "react";
import { useQuery } from "@apollo/client";
import { CURRENTUSER } from "../graphql/queries";
import { useAppContext } from "@/app/providers/AppProvider";

export default function CurrentUserProvider({ children }) {
  const { data, loading, error } = useQuery(CURRENTUSER);
  const { setCurrentUser } = useAppContext();

  useEffect(() => {
    if (data?.currentUser) {
      setCurrentUser(data.currentUser);
    }
  }, [data, setCurrentUser]);

  if (loading) return null;
  if (error) return null;

  return children;
}

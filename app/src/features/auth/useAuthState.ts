import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebase";

export type AuthState = {
  user: import("firebase/auth").User | null;
  isLoading: boolean;
};

export function useAuthState(): AuthState {
  const [user, setUser] = useState<import("firebase/auth").User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsLoading(false);
    });
    return unsubscribe;
  }, []);

  return { user, isLoading };
}

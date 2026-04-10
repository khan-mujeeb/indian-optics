import { useInternetIdentity } from "@caffeineai/core-infrastructure";

export type AuthStatus =
  | "initializing"
  | "idle"
  | "logging-in"
  | "success"
  | "loginError";

export interface UseAuthReturn {
  isAuthenticated: boolean;
  isLoading: boolean;
  loginStatus: AuthStatus;
  login: () => void;
  logout: () => void;
  principal: string | null;
}

export function useAuth(): UseAuthReturn {
  const { login, clear, loginStatus, identity } = useInternetIdentity();

  const isAuthenticated = loginStatus === "success";
  const isLoading =
    loginStatus === "logging-in" || loginStatus === "initializing";
  const principal = identity?.getPrincipal().toText() ?? null;

  return {
    isAuthenticated,
    isLoading,
    loginStatus,
    login,
    logout: clear,
    principal,
  };
}

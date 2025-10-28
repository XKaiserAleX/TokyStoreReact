import React from "react";
import { renderHook, act } from "@testing-library/react";
import { AuthProvider, useAuth } from "../context/AuthContext.jsx";

describe("AuthContext", () => {
  it("permite loguearse y desloguearse", () => {
    const wrapper = ({ children }) => <AuthProvider>{children}</AuthProvider>;

    const { result } = renderHook(() => useAuth(), { wrapper });

    //Login con datos falsos
    act(() => {
      result.current.login({ username: "jose", role: "admin" });
    });
    expect(result.current.user.username).toBe("jose");

    //Logout
    act(() => {
      result.current.logout();
    });
    expect(result.current.user).toBeNull();
  });
});

import React from "react";
import { renderHook, act } from "@testing-library/react";
import { ThemeProvider, useTheme } from "../context/ThemeContext.jsx";

describe("ThemeContext", () => {
  it("alterna entre claro y oscuro", () => {
    const wrapper = ({ children }) => <ThemeProvider>{children}</ThemeProvider>;

    const { result } = renderHook(() => useTheme(), { wrapper });

    //Estado inicial
    expect(result.current.dark).toBe(false);

    //Cambiar a oscuro
    act(() => {
      result.current.toggleTheme();
    });
    expect(result.current.dark).toBe(true);

    //Cambiar a claro otra vez
    act(() => {
      result.current.toggleTheme();
    });
    expect(result.current.dark).toBe(false);
  });
});


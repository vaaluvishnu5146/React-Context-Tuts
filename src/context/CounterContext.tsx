import React, { useState, createContext, type ReactNode } from "react";

interface CounterContextI {
  count: number;
  increment: (e) => void;
  decrement: (e) => void;
}

export default function CounterContextProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [count, setCount] = useState(0);

  function increment(e: React.InputEvent<HTMLButtonElement>) {
    e.preventDefault();
    setCount(count + 1);
  }

  function decrement(e: React.InputEvent<HTMLButtonElement>) {
    e.preventDefault();
    setCount(count - 1);
  }

  return (
    <CounterContext.Provider
      value={{
        count: count,
        increment,
        decrement,
      }}
    >
      {children}
    </CounterContext.Provider>
  );
}

export const CounterContext = createContext<CounterContextI | null>(null);

"use client";

import { UserPublicData } from "@/lib/types";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from "react";

type UserPublicDataContextType = {
  userPublicData: UserPublicData | null;
  setUserPublicData: Dispatch<SetStateAction<UserPublicData | null>>;
};

type CurrentProjectID = number;

type CurrentProjectIDContextType = {
  currentProjectID: CurrentProjectID | null;
  setCurrentProjectID: Dispatch<SetStateAction<CurrentProjectID | null>>;
};

export const UserPublicDataContext =
  createContext<UserPublicDataContextType | null>(null);

export const CurrentProjectIDContext =
  createContext<CurrentProjectIDContextType | null>(null);

export default function Providers({
  user,
  children,
}: Readonly<{
  user: UserPublicData | null;
  children: React.ReactNode;
}>) {
  const [userPublicData, setUserPublicData] = useState<UserPublicData | null>(
    user ?? null
  );

  // const [currentProjectID, setCurrentProjectID] =
  //   useState<CurrentProjectID | null>(null);
  const [currentProjectID, setCurrentProjectID] =
    useState<CurrentProjectID | null>(() => {
      if (typeof window !== "undefined") {
        const storedCurrentProjectID = localStorage.getItem(
          "storedCurrentProjectID"
        );

        return storedCurrentProjectID
          ? Number(storedCurrentProjectID) ?? null
          : null;
      }
      return null;
    });

  useEffect(() => {
    if (currentProjectID) {
      localStorage.setItem(
        "storedCurrentProjectID",
        currentProjectID?.toString()
      );
    } else {
      localStorage.removeItem("storedCurrentProjectID");
    }
  }, [currentProjectID]);

  return (
    <UserPublicDataContext.Provider
      value={{ userPublicData, setUserPublicData }}
    >
      <CurrentProjectIDContext.Provider
        value={{ currentProjectID, setCurrentProjectID }}
      >
        {children}
      </CurrentProjectIDContext.Provider>
    </UserPublicDataContext.Provider>
  );
}

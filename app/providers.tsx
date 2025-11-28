"use client";

import { UserPublicData } from "@/lib/types";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import moment from "moment";
import "moment/locale/fr";

type UserPublicDataContextType = {
  userPublicData: UserPublicData | null;
  setUserPublicData: Dispatch<SetStateAction<UserPublicData | null>>;
};

type CurrentProjectID = number;

type CurrentProjectIDContextType = {
  currentProjectID: CurrentProjectID | null;
  setCurrentProjectID: Dispatch<SetStateAction<CurrentProjectID | null>>;
};

type SelectedProducts = {
  id: number;
  quantity: number;
}[];

type SelectedProductsContextType = {
  selectedProducts: SelectedProducts;
  setSelectedProducts: Dispatch<SetStateAction<SelectedProducts>>;
};

export const UserPublicDataContext =
  createContext<UserPublicDataContextType | null>(null);

export const CurrentProjectIDContext =
  createContext<CurrentProjectIDContextType | null>(null);

export const SelectedProductsContext =
  createContext<SelectedProductsContextType | null>(null);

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

  useEffect(() => {
    console.log("UserPublicData updated:", userPublicData);
  }, [userPublicData]);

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

  const [selectedProducts, setSelectedProducts] = useState<SelectedProducts>(
    () => {
      if (typeof window !== "undefined") {
        const storedSelectedProducts = localStorage.getItem(
          "storedSelectedProducts"
        );

        if (!storedSelectedProducts) return [];

        try {
          const parsed = JSON.parse(storedSelectedProducts);
          return Array.isArray(parsed)
            ? parsed.filter(
                (item) =>
                  typeof item.id === "number" &&
                  typeof item.quantity === "number"
              )
            : [];
        } catch {
          return [];
        }
      }
      return [];
    }
  );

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

  // Ensure Moment uses French locale on the client
  useEffect(() => {
    try {
      moment.locale("fr");
    } catch (e) {
      // ignore
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "storedSelectedProducts",
      JSON.stringify(selectedProducts)
    );
  }, [selectedProducts]);

  return (
    <UserPublicDataContext.Provider
      value={{ userPublicData, setUserPublicData }}
    >
      <CurrentProjectIDContext.Provider
        value={{ currentProjectID, setCurrentProjectID }}
      >
        <SelectedProductsContext.Provider
          value={{ selectedProducts, setSelectedProducts }}
        >
          {children}
        </SelectedProductsContext.Provider>
      </CurrentProjectIDContext.Provider>
    </UserPublicDataContext.Provider>
  );
}

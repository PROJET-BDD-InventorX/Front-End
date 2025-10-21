// import { NextResponse } from "next/server";

// export async function POST(request: Request) {
//   try {
//     const body = await request.json();
//     console.log("ok");
//     console.log(body);
//     return NextResponse.json({ ok: true });
//   } catch (error) {
//     console.error("Newsletter subscription error:", error);
//     return NextResponse.json(
//       { error: "Internal server error" },
//       { status: 500 }
//     );
//   }
//   //   console.log("OK");
//   //   return NextResponse.json({ ok: true });
// }

import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import bcrypt from "bcryptjs";
import { createAccessToken } from "@/lib/utils";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { email, password } = body;
    console.log(email);
    console.log(password);

    const cookieStore = await cookies();

    // Validate email format
    // const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailRegex = /^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/gm;
    if (!emailRegex.test(email)) {
      return NextResponse.json("Invalid email format", { status: 400 });
    }

    //   GOOD CREDENTIALS : admin@inventorx.com - 12345

    if (email !== "admin@inventorx.com") {
      console.log("error with the email 2");
      return NextResponse.json(
        "We don't have any account linked to this email adress !",
        { status: 400 }
      );
    }

    // README:
    // Verify if email adress exists in our db
    //  -> if not, return an error
    //  -> if yes, compare the hashed password with the local hached password (use eg await bcrypt.compare("B4c0/\/", hash);)
    // If both passwords are equal, create jwt token with header, payload (email adress and user role) and signature (local signature only known from server, stored in .env)
    // We store that jwt token in an HTTP-ONLY cookie that front can access
    // When we reconnect to the site, we get that jwt token (if it exists) and we verify his signature with jwt.verify(...), if ok we connect the user to his account

    const salt = await bcrypt.genSalt(10);

    const tempPassword = "12345";
    const tempPasswordHash = await bcrypt.hash(tempPassword, salt);

    // Compare local password with the hashed one in the db -> return boolean
    const passwordsComparison = await bcrypt.compare(
      password,
      tempPasswordHash
    );
    if (passwordsComparison) {
      // Equal => get data and generate a jwt
      // const userData: {
      //   email: string;
      //   id: number;
      //   status: "student" | "manager";
      // } = { email: "admin@inventorx.com", id: 240333, status: "student" };
      const userData: {
        id: number;
        status: "student" | "manager";
      } = { id: 240333, status: "student" };

      const accessToken = createAccessToken(userData);
      console.log("accessToken", accessToken);
      if (accessToken) {
        cookieStore.set({
          name: "auth_token",
          value: accessToken,
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          maxAge: 3600, // maxAge in seconds
          sameSite: true,
          path: "/",
        });

        return NextResponse.json({ success: true, user: userData });
      } else {
        return NextResponse.json("Sorry, there was an error.", {
          status: 400,
        });
      }
    } else {
      // Not equal => throw an error
      return NextResponse.json("Credentials don't match!", { status: 401 });
    }
  } catch (err) {
    console.log(err);
    return NextResponse.json("There was an error...", { status: 400 });
  }
}

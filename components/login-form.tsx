import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useContext, useState } from "react";
import { IconEye, IconEyeClosed } from "@tabler/icons-react";
import { UserPublicDataContext } from "@/app/providers";
import { Spinner } from "./ui/spinner";

export function LoginForm({
  className,
  toggleAuth,
  ...props
}: React.ComponentProps<"div"> & { toggleAuth: () => void }) {
  const userPublicDataContext = useContext(UserPublicDataContext);

  if (!userPublicDataContext) return <Spinner className="self-center" />;

  const { setUserPublicData } = userPublicDataContext;

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState<boolean>(false);

  const login = async (e: React.FormEvent) => {
    e.preventDefault(); // !! prevent typeError : load failed

    try {
      const loginRes = await fetch("/api/users/sign_in", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await loginRes.json();

      const { user } = data;

      if (loginRes.ok) {
        // Ok
        if (setUserPublicData) {
          setUserPublicData(user);
        }
        toggleAuth();
      } else {
        console.log(data);
        alert(data);
      }
    } catch (err) {
      alert("Internal error");
      console.log("Internal error");
    }
  };

  const setFormField = (field: string, text: string) => {
    setFormData((prevData) => ({ ...prevData, [field]: text }));
  };

  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  // const handleTest = async () => {
  //   const projectsRes = await fetch("http://100.117.205.35:8000/projects/", {
  //     method: "GET",
  //   });

  //   const data = await projectsRes.json();
  //   // console.log(data);
  //   // alert(data[0]?.titre || "No data");

  //   setData(data);
  // };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Bonjour</CardTitle>
          <CardDescription>
            Connectez-vous à votre compte pour continuer.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={login}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@doe.com"
                  required
                  onChange={(e) => setFormField("email", e.target.value)}
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Mot de passe</FieldLabel>
                  <button
                    onClick={toggleShowPassword}
                    className="ml-auto cursor-pointer"
                  >
                    {!showPassword ? <IconEyeClosed /> : <IconEye />}
                  </button>
                </div>
                <div className="relative flex items-center">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="123456789"
                    onChange={(e) => setFormField("password", e.target.value)}
                  />
                </div>
              </Field>
              <Field>
                <Button type="submit">Se connecter</Button>
                {/* <FieldDescription className="text-center">
                  Don&apos;t have an account? <a href="#">Sign up</a>
                </FieldDescription> */}
              </Field>
            </FieldGroup>
          </form>
          {/* <Button onClick={handleTest}>TEST DJANGO CONNECTION</Button> */}
        </CardContent>
      </Card>

      {/* {data.length > 0 && (
        <Card>
          <ul>
            {data.map((item: any) => (
              <li key={item.id}>
                {item.id} - {item.titre} : {item.description}
              </li>
            ))}
          </ul>
        </Card>
      )} */}
      {/* <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription> */}
    </div>
  );
}

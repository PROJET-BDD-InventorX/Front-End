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
import { signIn } from "@/lib/django/users";

export function LoginForm({
  className,
  toggleAuth,
  ...props
}: React.ComponentProps<"div"> & { toggleAuth: () => void }) {
  const userPublicDataContext = useContext(UserPublicDataContext);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState<boolean>(false);

  if (!userPublicDataContext) return <Spinner className="self-center" />;

  const { setUserPublicData } = userPublicDataContext;

  const login = async (e: React.FormEvent) => {
    e.preventDefault(); // !! prevent typeError : load failed

    signIn(formData)
      .then((user) => {
        console.log(user);
        if (setUserPublicData) {
          setUserPublicData(user);
        }
        toggleAuth();
      })
      .catch((err) => {
        alert(err);
      });
  };

  const setFormField = (field: string, text: string) => {
    setFormData((prevData) => ({ ...prevData, [field]: text }));
  };

  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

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
                    type="button"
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
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

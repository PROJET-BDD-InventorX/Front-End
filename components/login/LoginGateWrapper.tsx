import { getUserFromCookie } from "./actions";
import { LoginGate } from "./LoginGate";

export default async function LoginGateWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getUserFromCookie();

  return <LoginGate user={user}>{children}</LoginGate>;
}

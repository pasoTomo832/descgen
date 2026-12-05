import { CredentialsForm } from "@/app/auth/credentials-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ confirmation?: string; next?: string }>;
}) {
  const { confirmation, next } = await searchParams;
  return <CredentialsForm mode="login" checkConfirmation={confirmation === "check"}
    destination={next === "/generate" || next === "/dashboard" ? next : "/"} />;
}

import { CredentialsForm } from "@/app/auth/credentials-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ confirmation?: string }>;
}) {
  const { confirmation } = await searchParams;
  return <CredentialsForm mode="login" checkConfirmation={confirmation === "check"} />;
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export function AuthNavigation() {
  const [account, setAccount] = useState<string | null | undefined>(undefined);
  const [error, setError] = useState(false);

  useEffect(() => {
    const { data: { subscription } } = createClient().auth.onAuthStateChange((_event, session) => {
      setAccount(session?.user.email ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  async function logOut() {
    const { error } = await createClient().auth.signOut({ scope: "local" });
    if (error) {
      setError(true);
      return;
    }
    window.location.assign("/");
  }

  return (
    <header className="border-b bg-white">
      <nav aria-label="Main navigation" className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3 text-sm">
        <Link href="/" className="mr-auto font-bold text-cyan-700">descgen</Link>
        <Link href="/generate">Generate</Link>
        <Link href="/blog">Blog</Link>
        {account && (
          <>
            <Link href="/dashboard">History</Link>
            <span className="max-w-48 truncate text-slate-600" title={account}>{account}</span>
            <button type="button" onClick={logOut} className="cursor-pointer font-medium">Log out</button>
          </>
        )}
        {account === null && (
          <>
            <Link href="/login">Log in</Link>
            <Link href="/signup">Sign up</Link>
          </>
        )}
        {error && <span role="alert">Could not log out. Please try again.</span>}
      </nav>
    </header>
  );
}

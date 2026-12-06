import type { Metadata } from "next";
import { AuthCard } from "@/components/auth/auth-card";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Sign in — DevSpace",
};

export default function LoginPage() {
  return (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in to continue building in public."
      footerText="Don't have an account?"
      footerLinkHref="/register"
      footerLinkText="Create one"
    >
      <LoginForm />
    </AuthCard>
  );
}

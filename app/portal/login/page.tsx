"use client";

import { useState, useEffect } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Shield, Eye, EyeOff, AlertCircle, Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormField, Input } from "@/components/ui";
import Link from "next/link";

const schema = z.object({
  email:    z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
type FormValues = z.infer<typeof schema>;

const ERROR_MESSAGES: Record<string, string> = {
  CredentialsSignin: "Invalid email or password. Please try again.",
  Default:           "Authentication failed. Please try again.",
  SessionRequired:   "Please sign in to access the portal.",
};

export default function PortalLoginPage() {
  const { status } = useSession();
  const router       = useRouter();
  const searchParams = useSearchParams();
  const [showPass, setShowPass]   = useState(false);
  const [authError, setAuthError] = useState("");

  const urlErr = searchParams.get("error");
  const urlErrorMessage = urlErr ? (ERROR_MESSAGES[urlErr] || ERROR_MESSAGES.Default) : "";
  const bannerError = authError || urlErrorMessage;

  // Redirect authenticated users
  useEffect(() => {
    if (status === "authenticated") {
      router.replace(searchParams.get("callbackUrl") || "/portal/dashboard");
    }
  }, [status, router, searchParams]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormValues) => {
    setAuthError("");
    const result = await signIn("credentials", {
      email:    data.email,
      password: data.password,
      redirect: false,
    });
    if (result?.error) {
      setAuthError(ERROR_MESSAGES[result.error] || ERROR_MESSAGES.Default);
    } else if (result?.ok) {
      router.push(searchParams.get("callbackUrl") || "/portal/dashboard");
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-gold-400 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="circuit-overlay opacity-[0.04]" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px]
                        bg-gold-400/5 rounded-full blur-[120px]" />
      </div>

      {/* Logo Header */}
      <header className="relative z-10 flex justify-center pt-12 pb-6">
        <Link href="/" className="flex items-center gap-3 group">
          <Shield className="w-7 h-7 text-gold-400" />
          <div>
            <p className="font-display text-[0.92rem] font-bold text-gold-400 tracking-[0.14em]">
              MERIDIAN CREST
            </p>
            <p className="text-[0.5rem] text-text-subtle tracking-[0.26em] uppercase">GROUP LLC</p>
          </div>
        </Link>
      </header>

      {/* Login Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 pb-16">
        <div className="w-full max-w-[420px]">

          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-gold-400/10 border border-gold-600/30 rounded-md
                            flex items-center justify-center mx-auto mb-5">
              <Lock className="w-6 h-6 text-gold-400" />
            </div>
            <h1 className="font-display text-2xl font-bold text-text-primary mb-2">
              Client Portal
            </h1>
            <p className="text-[0.83rem] text-text-muted">
              Sign in to access reports, documents, and your security dashboard.
            </p>
          </div>

          {/* Error Banner */}
          {bannerError && (
            <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/25 rounded p-3.5 mb-5">
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
              <p className="text-[0.82rem] text-red-400">{bannerError}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="card p-7 md:p-8 flex flex-col gap-5">

              <FormField label="Email Address" required error={errors.email?.message}>
                <Input
                  {...register("email")}
                  type="email"
                  placeholder="you@company.com"
                  autoComplete="email"
                  error={!!errors.email}
                />
              </FormField>

              <FormField label="Password" required error={errors.password?.message}>
                <div className="relative">
                  <Input
                    {...register("password")}
                    type={showPass ? "text" : "password"}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    error={!!errors.password}
                    className="pr-11"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-text-subtle
                               hover:text-text-muted transition-colors"
                    aria-label={showPass ? "Hide password" : "Show password"}
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </FormField>

              <div className="flex justify-end -mt-2">
                <Link
                  href="/portal/forgot-password"
                  className="text-[0.75rem] text-text-subtle hover:text-gold-400 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={isSubmitting}
                className="w-full justify-center mt-1"
              >
                Sign In to Portal
              </Button>
            </div>
          </form>

          {/* Footer Links */}
          <div className="text-center mt-6 space-y-2">
            <p className="text-[0.78rem] text-text-subtle">
              Not a client yet?{" "}
              <Link href="/contact" className="text-gold-400 hover:text-gold-300 transition-colors">
                Request access →
              </Link>
            </p>
            <p className="text-[0.72rem] text-text-subtle">
              Need help?{" "}
              <a href="mailto:support@meridiancrestgroup.com"
                 className="text-text-muted hover:text-gold-400 transition-colors">
                support@meridiancrestgroup.com
              </a>
            </p>
          </div>
        </div>
      </main>

      {/* Security Note */}
      <footer className="relative z-10 text-center pb-8">
        <p className="text-[0.65rem] text-text-subtle flex items-center justify-center gap-1.5">
          <Shield className="w-3 h-3 text-gold-600" />
          Encrypted connection · Sessions expire after 8 hours · All access is logged
        </p>
      </footer>
    </div>
  );
}

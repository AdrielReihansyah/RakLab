"use client";

import { useState, useTransition } from "react";
import { EyeIcon, EyeOffIcon, Loader2Icon, LockKeyholeIcon } from "lucide-react";

import { loginAction, type LoginState } from "@/app/login/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const IDLE_STATE: LoginState = { status: "idle", message: "" };

export function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<LoginState["fieldErrors"]>();
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    startTransition(async () => {
      const res = await loginAction(IDLE_STATE, formData);
      if (res?.status === "error") {
        setErrorMsg(res.message);
        setFieldErrors(res.fieldErrors);
      }
    });
  };

  return (
    <Card className="w-full max-w-md rounded-2xl border border-border bg-card/95 p-2 shadow-sm ring-0 backdrop-blur-md">
      <CardHeader className="gap-2 pb-2">
        <div className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-secondary text-foreground">
          <LockKeyholeIcon className="size-4" strokeWidth={1.5} />
        </div>
        <CardTitle className="text-xl font-medium tracking-tight text-foreground">
          Masuk ke RakLab
        </CardTitle>
        <CardDescription className="text-sm text-muted-foreground">
          Akses terbatas untuk pengurus dan staf inventaris Laboratorium Teknik
          Informatika
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-4">
        <form action={handleSubmit} className="flex flex-col gap-5" noValidate>
          <FieldGroup className="gap-4">
            <Field data-invalid={Boolean(fieldErrors?.username) || undefined}>
              <FieldLabel htmlFor="login-username">Username staf</FieldLabel>
              <Input
                id="login-username"
                name="username"
                type="text"
                autoComplete="username"
                autoFocus
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (fieldErrors?.username) {
                    setFieldErrors((p) => ({ ...p, username: undefined }));
                  }
                  if (errorMsg) setErrorMsg("");
                }}
                placeholder="admin1"
                aria-invalid={Boolean(fieldErrors?.username) || undefined}
                aria-describedby={
                  fieldErrors?.username ? "login-username-error" : undefined
                }
                className="h-10"
                required
              />
              {fieldErrors?.username ? (
                <FieldError id="login-username-error">
                  {fieldErrors.username}
                </FieldError>
              ) : null}
            </Field>

            <Field data-invalid={Boolean(fieldErrors?.password) || undefined}>
              <FieldLabel htmlFor="login-password">Kata sandi</FieldLabel>
              <div className="relative flex items-center">
                <Input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors?.password) {
                      setFieldErrors((p) => ({ ...p, password: undefined }));
                    }
                    if (errorMsg) setErrorMsg("");
                  }}
                  placeholder="Masukkan kata sandi"
                  aria-invalid={Boolean(fieldErrors?.password) || undefined}
                  aria-describedby={
                    fieldErrors?.password ? "login-password-error" : undefined
                  }
                  className="h-10 pr-10"
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={
                    showPassword
                      ? "Sembunyikan kata sandi"
                      : "Tampilkan kata sandi"
                  }
                  className="absolute right-1.5 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOffIcon strokeWidth={1.5} />
                  ) : (
                    <EyeIcon strokeWidth={1.5} />
                  )}
                </Button>
              </div>
              {fieldErrors?.password ? (
                <FieldError id="login-password-error">
                  {fieldErrors.password}
                </FieldError>
              ) : null}
            </Field>
          </FieldGroup>

          {errorMsg ? (
            <div
              role="alert"
              className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
            >
              {errorMsg}
            </div>
          ) : null}

          <Button type="submit" size="lg" disabled={isPending} className="w-full">
            {isPending ? (
              <>
                <Loader2Icon
                  data-icon="inline-start"
                  className="animate-spin"
                />
                <span>Memeriksa akun</span>
              </>
            ) : (
              <span>Masuk ke Inventaris</span>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

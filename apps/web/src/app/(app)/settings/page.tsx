"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { Bell, Moon, Palette, Shield, Sun, User } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useTheme } from "@/hooks/use-theme";
import { currentUser } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { PageTransition } from "@/components/page-transition";

const profileSchema = z.object({
  name: z.string().min(2, "Name is too short"),
  username: z.string().min(3, "Username is too short"),
  bio: z.string().max(200, "Keep it under 200 characters"),
  location: z.string().optional(),
});

type ProfileValues = z.infer<typeof profileSchema>;

const sections = [
  { id: "profile", label: "Profile", icon: User },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Shield },
] as const;

export default function SettingsPage() {
  const [section, setSection] = useState<(typeof sections)[number]["id"]>("profile");
  const { theme, setTheme } = useTheme();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: currentUser.name,
      username: currentUser.username,
      bio: currentUser.bio,
      location: currentUser.location,
    },
  });

  async function onSubmit() {
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  return (
    <PageTransition>
      <div className="mx-auto flex max-w-4xl gap-8 px-4 py-6 sm:px-6">
        <aside className="hidden w-48 shrink-0 flex-col gap-1 sm:flex">
          {sections.map((s) => (
            <button
              key={s.id}
              onClick={() => setSection(s.id)}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                section === s.id ? "bg-surface-2 text-foreground" : "text-muted-foreground hover:bg-surface-2/60 hover:text-foreground"
              )}
            >
              <s.icon className="size-4" />
              {s.label}
            </button>
          ))}
        </aside>

        <div className="flex-1">
          <h1 className="mb-6 text-2xl font-semibold tracking-tight text-foreground">Settings</h1>

          {section === "profile" && (
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5 rounded-xl border border-border bg-surface-1 p-5">
              <div className="flex items-center gap-4">
                <Avatar src={currentUser.avatarUrl} name={currentUser.name} size={64} />
                <div>
                  <Button type="button" variant="secondary" size="sm">
                    Change avatar
                  </Button>
                  <p className="mt-1.5 text-xs text-muted-foreground">PNG or JPG, max 4MB.</p>
                </div>
              </div>

              <Field label="Display name" error={errors.name?.message}>
                <Input {...register("name")} />
              </Field>

              <Field label="Username" error={errors.username?.message}>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">@</span>
                  <Input className="pl-7" {...register("username")} />
                </div>
              </Field>

              <Field label="Bio" error={errors.bio?.message}>
                <Textarea rows={3} {...register("bio")} />
              </Field>

              <Field label="Location" error={errors.location?.message}>
                <Input {...register("location")} />
              </Field>

              <div className="flex justify-end gap-2 border-t border-border pt-4">
                <Button type="submit" loading={isSubmitting} disabled={!isDirty}>
                  Save changes
                </Button>
              </div>
            </form>
          )}

          {section === "appearance" && (
            <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface-1 p-5">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Theme</h3>
                <p className="text-sm text-muted-foreground">Choose how DevSpace looks on this device.</p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:w-96">
                <button
                  onClick={() => setTheme("dark")}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors",
                    theme === "dark" ? "border-accent bg-accent-soft" : "border-border hover:bg-surface-2"
                  )}
                >
                  <Moon className="size-5 text-foreground" />
                  <span className="text-sm font-medium text-foreground">Dark</span>
                </button>
                <button
                  onClick={() => setTheme("light")}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-lg border p-4 transition-colors",
                    theme === "light" ? "border-accent bg-accent-soft" : "border-border hover:bg-surface-2"
                  )}
                >
                  <Sun className="size-5 text-foreground" />
                  <span className="text-sm font-medium text-foreground">Light</span>
                </button>
              </div>
            </div>
          )}

          {section === "notifications" && (
            <div className="flex flex-col gap-1 rounded-xl border border-border bg-surface-1 p-5">
              {["Likes and reactions", "Comments on your posts", "New followers", "Direct messages", "Product updates"].map(
                (label) => (
                  <label key={label} className="flex items-center justify-between border-b border-border/60 py-3 text-sm last:border-none">
                    <span className="text-foreground">{label}</span>
                    <input type="checkbox" defaultChecked className="size-4 accent-teal-500" />
                  </label>
                )
              )}
            </div>
          )}

          {section === "security" && (
            <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface-1 p-5">
              <Field label="Current password">
                <Input type="password" placeholder="••••••••" />
              </Field>
              <Field label="New password">
                <Input type="password" placeholder="••••••••" />
              </Field>
              <div className="flex justify-end border-t border-border pt-4">
                <Button>Update password</Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageTransition>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-muted-foreground">{label}</label>
      {children}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}

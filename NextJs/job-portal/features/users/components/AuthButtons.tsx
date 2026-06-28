import { Button } from "@/components/ui/button";
import {
  SignInButton,
  SignUpButton,
  SignOutButton,
} from "@clerk/nextjs";
import { ComponentProps } from "react";

export function ClerkSignUpButton({
  children = <Button>Sign Up</Button>,
  ...props
}: ComponentProps<typeof SignUpButton>) {
  return (
    <SignUpButton {...props}>
      {children}
    </SignUpButton>
  );
}

export function ClerkSignInButton({
  children = <Button>Sign In</Button>,
  ...props
}: ComponentProps<typeof SignInButton>) {
  return (
    <SignInButton {...props}>
      {children}
    </SignInButton>
  );
}

export function ClerkSignOutButton({
  children = <Button>Sign Out</Button>,
  ...props
}: ComponentProps<typeof SignOutButton>) {
  return (
    <SignOutButton {...props}>
      {children}
    </SignOutButton>
  );
}
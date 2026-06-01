import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <SignIn
      appearance={{
        elements: {
          rootBox: "mx-auto",
          card: "bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl",
        },
      }}
    />
  );
}

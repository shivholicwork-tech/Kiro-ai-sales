import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <SignUp
      appearance={{
        elements: {
          rootBox: "mx-auto",
          card: "bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl",
        },
      }}
    />
  );
}

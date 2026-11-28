import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="gradient-bg min-h-screen flex items-center justify-center">
      <SignIn />
    </div>
  );
}

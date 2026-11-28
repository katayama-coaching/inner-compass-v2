import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="gradient-bg min-h-screen flex items-center justify-center">
      <SignUp />
    </div>
  );
}

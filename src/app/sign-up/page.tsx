import AuthFrame from "@/components/auth/AuthFrame";
import SignUpForm from "@/components/auth/SignUpForm";

export default function SignUpPage() {
  return (
    <AuthFrame
      heading="Let’s Get Started!"
      description="Please Enter your Email Address to Start your Online Application"
      image="sign-up.jpg"
    >
      <SignUpForm />
    </AuthFrame>
  );
}

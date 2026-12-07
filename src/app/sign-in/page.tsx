import AuthFrame from "@/components/auth/AuthFrame";
import SignInForm from "@/components/auth/SignInForm";
import SiteFooter from "@/components/layout/SiteFooter";

export default function SignInPage() {
  return (
    <>
      <AuthFrame
        heading="Welcome Back!"
        description="Sign in to your account and join us"
        image="sign-in.jpg"
      >
        <SignInForm />
      </AuthFrame>
      <SiteFooter />
    </>
  );
}

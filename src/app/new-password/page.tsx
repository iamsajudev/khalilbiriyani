import AuthFrame from "@/components/auth/AuthFrame";
import NewPasswordForm from "@/components/auth/NewPasswordForm";
import SiteFooter from "@/components/layout/SiteFooter";

export default function NewPasswordPage() {
  return (
    <>
      <AuthFrame
        heading="OTP sent Successfully!"
        description="We've sent a 6-digit confirmation email to your email. Please enter the code in below box to verify your email."
        image="new-pass.jpg"
      >
        <NewPasswordForm />
      </AuthFrame>
      <SiteFooter />
    </>
  );
}

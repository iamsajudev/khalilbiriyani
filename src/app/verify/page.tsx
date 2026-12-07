import AuthFrame from "@/components/auth/AuthFrame";
import VerifyEmailForm from "@/components/auth/VerifyEmailForm";
import SiteFooter from "@/components/layout/SiteFooter";

export default function VerifyPage() {
  return (
    <>
      <AuthFrame
        heading="Please check your email!"
        description="We have emailed a 6-digit confirmation code to example@gmail, please enter the code in below box to verify your email."
        image="verify.jpg"
      >
        <VerifyEmailForm />
      </AuthFrame>
      <SiteFooter />
    </>
  );
}

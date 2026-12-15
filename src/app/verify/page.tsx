import { Suspense } from "react";
import AuthFrame from "@/components/auth/AuthFrame";
import VerifyEmailForm from "@/components/auth/VerifyEmailForm";
import SiteFooter from "@/components/layout/SiteFooter";

export default function VerifyPage() {
  return (
    <>
      <AuthFrame
        heading="Please check your email!"
        description="Open the verification link sent to your email to activate your account."
        image="verify.jpg"
      >
        <Suspense fallback={<p>Checking verification link...</p>}>
          <VerifyEmailForm />
        </Suspense>
      </AuthFrame>
      <SiteFooter />
    </>
  );
}

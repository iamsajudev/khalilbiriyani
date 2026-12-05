import AuthFrame from "@/components/auth/AuthFrame";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export default function ForgetPasswordPage() {
  return (
    <AuthFrame
      heading="Forgot your password?"
      description="Please enter the email address associated with your account and We will email you a link to reset your password."
      image="forget-image.jpg"
    >
      <ForgotPasswordForm />
    </AuthFrame>
  );
}

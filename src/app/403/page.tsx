import StatusErrorPage from "@/components/utility/StatusErrorPage";
import SiteFooter from "@/components/layout/SiteFooter";

export default function ForbiddenPage() {
  return (
    <>
      <StatusErrorPage
        image="/assets/img/403.png"
        imageAlt="403 error"
        title="No Permission Granted"
        description="The page you're trying to access has restricted access. Please kindly refer to your system administrator."
        style="style-2"
      />
      <SiteFooter />
    </>
  );
}

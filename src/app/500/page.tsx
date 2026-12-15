import StatusErrorPage from "@/components/utility/StatusErrorPage";
import SiteFooter from "@/components/layout/SiteFooter";

export default function ServerErrorPage() {
  return (
    <>
      <StatusErrorPage
        image="/assets/img/500.png"
        imageAlt="500 error"
        title="Internal Server Error"
        description="We’re experiencing a temporary server issue. The request couldn’t be completed right now, but our system will be back shortly."
      />
      <SiteFooter />
    </>
  );
}

import CustomerAccountShell from "@/components/account/CustomerAccountShell";
import DashboardContent from "@/components/account/DashboardContent";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";

export default function MyAccountPage() {
  return (
    <main>
      <PageBreadcrumb title="My Account" />

      {/* Main Content Area */}
      <div className="bg-light" style={{ minHeight: "100vh" }}>
        <CustomerAccountShell>
          <DashboardContent />
        </CustomerAccountShell>
      </div>
    </main>
  );
}
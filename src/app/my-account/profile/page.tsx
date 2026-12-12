import CustomerAccountShell from "@/components/account/CustomerAccountShell";
import AccountDetailsContent from "@/components/account/AccountDetailsContent";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";

export default function AccountProfilePage() {
  return (
    <main>
      <PageBreadcrumb title="Account Details" />
      <div className="bg-light" style={{ minHeight: "100vh" }}>
        <CustomerAccountShell>
          <AccountDetailsContent />
        </CustomerAccountShell>
      </div>
    </main>
  );
}
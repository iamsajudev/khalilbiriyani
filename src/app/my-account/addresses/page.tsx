import CustomerAccountShell from "@/components/account/CustomerAccountShell";
import AddressesContent from "@/components/account/AddressesContent";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";

export default function AddressesPage() {
  return (
    <main>
      <PageBreadcrumb title="My Addresses" />
      <div className="bg-light" style={{ minHeight: "100vh" }}>
        <CustomerAccountShell>
          <AddressesContent />
        </CustomerAccountShell>
      </div>
    </main>
  );
}
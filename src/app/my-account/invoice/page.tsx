import { Suspense } from "react";
import CustomerAccountShell from "@/components/account/CustomerAccountShell";
import InvoiceContent from "@/components/account/InvoiceContent";
import PageBreadcrumb from "@/components/inner-pages/PageBreadcrumb";

export default function InvoicePage() {
  return (
    <main>
      {/* 👇 PageBreadcrumb add kora hoyeche 👇 */}
      <PageBreadcrumb title="Invoice" />
      
      <div className="bg-light" style={{ minHeight: "100vh" }}>
        <CustomerAccountShell>
          <Suspense 
            fallback={
              <div className="p-5 text-center text-muted bg-white rounded-4 shadow-sm border">
                <div className="spinner-border text-warning mb-3" role="status"></div>
                <p className="mb-0">Loading your invoice...</p>
              </div>
            }
          >
            <InvoiceContent />
          </Suspense>
        </CustomerAccountShell>
      </div>
    </main>
  );
}
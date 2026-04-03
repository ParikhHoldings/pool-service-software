import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Waves, MapPin, ClipboardList, DollarSign, Users, ArrowRight } from "lucide-react";

export default async function Dashboard() {
  const { userId } = await auth();
  if (!userId) redirect("/auth/sign-in");
  const user = await currentUser();
  const firstName = user?.firstName || "there";
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-2"><div className="w-8 h-8 bg-cyan-600 rounded-lg flex items-center justify-center"><Waves className="w-4 h-4 text-white" /></div><span className="font-bold text-gray-900">PoolPro</span></div>
          <nav className="flex items-center gap-5 text-sm">
            <Link href="/route" className="text-gray-600 hover:text-gray-900 flex items-center gap-1"><MapPin className="w-4 h-4" />Route</Link>
            <Link href="/customers" className="text-gray-600 hover:text-gray-900 flex items-center gap-1"><Users className="w-4 h-4" />Customers</Link>
            <Link href="/invoices" className="text-gray-600 hover:text-gray-900 flex items-center gap-1"><DollarSign className="w-4 h-4" />Invoices</Link>
          </nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-4 py-10">
        <div className="mb-8"><h1 className="text-2xl font-bold text-gray-900">Good morning, {firstName} 👋</h1><p className="text-gray-600 mt-1">Here&apos;s today&apos;s run.</p></div>
        <div className="grid sm:grid-cols-3 gap-6 mb-10">
          {[
            { label: "Stops Today", value: "0", icon: <MapPin className="w-5 h-5 text-cyan-600" /> },
            { label: "Services Logged", value: "0", icon: <ClipboardList className="w-5 h-5 text-green-600" /> },
            { label: "Unpaid Invoices", value: "$0", icon: <DollarSign className="w-5 h-5 text-orange-500" /> },
          ].map((s) => (
            <div key={s.label} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-3"><span className="text-sm text-gray-500">{s.label}</span>{s.icon}</div>
              <div className="text-3xl font-bold text-gray-900">{s.value}</div>
            </div>
          ))}
        </div>
        <div className="bg-cyan-600 rounded-2xl p-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1"><h2 className="text-xl font-bold text-white mb-2">Add your first customer to start</h2><p className="text-cyan-200 text-sm">Build your customer list, then set up your daily route. PoolPro will keep service history for every pool.</p></div>
            <Link href="/customers" className="shrink-0 inline-flex items-center gap-2 bg-white text-cyan-700 px-6 py-3 rounded-xl font-semibold hover:bg-cyan-50">Add Customer <ArrowRight className="w-4 h-4" /></Link>
          </div>
        </div>
      </main>
    </div>
  );
}

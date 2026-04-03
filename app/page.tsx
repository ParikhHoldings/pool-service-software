import Link from "next/link";
import { CheckCircle, Waves, MapPin, FileText, Droplets, ClipboardList, DollarSign, ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <nav className="border-b border-gray-100 bg-white sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-cyan-600 rounded-lg flex items-center justify-center"><Waves className="w-4 h-4 text-white" /></div>
            <span className="font-bold text-gray-900 text-lg">PoolPro</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <Link href="#features" className="text-gray-600 hover:text-gray-900 text-sm">Features</Link>
            <Link href="#pricing" className="text-gray-600 hover:text-gray-900 text-sm">Pricing</Link>
            <Link href="/auth/sign-in" className="text-gray-600 hover:text-gray-900 text-sm">Sign In</Link>
            <Link href="/auth/sign-up" className="bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-cyan-700">Start Free Trial</Link>
          </div>
        </div>
      </nav>

      <section className="py-24 px-4 bg-gradient-to-br from-cyan-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full text-sm font-medium mb-6">
            <Waves className="w-4 h-4" />
            Built for solo pool techs and small pool companies
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-gray-900 mb-6 text-balance">
            Ditch the paper route sheet.<br /><span className="text-cyan-600">Run your route digitally.</span>
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            PoolPro replaces your paper notebooks with digital route scheduling, chemical logging, equipment tracking, and customer invoicing — all on your phone at poolside.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/sign-up" className="bg-cyan-600 text-white px-8 py-4 rounded-xl text-lg font-semibold hover:bg-cyan-700 transition-colors flex items-center gap-2 justify-center">
              Start 14-Day Free Trial <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="#pricing" className="border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold hover:border-gray-300 transition-colors">See Pricing</Link>
          </div>
          <p className="text-sm text-gray-500 mt-4">No credit card · Cancel anytime</p>
        </div>
      </section>

      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">The paper route problem</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-6 border border-red-100">
              <h3 className="font-semibold text-gray-900 mb-3">❌ Today (paper + phone)</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {["Route list on paper — rained on last Tuesday", "Chemical notes in notebook — can't read own handwriting", "Customer calls asking 'when are you coming?' — you don't know yet", "Invoice = calculated by hand at end of month", "Equipment age? Filter last replaced? No idea", "New tech joining route? Give them a copy of your notebook"].map((p, i) => (
                  <li key={i} className="flex items-start gap-2"><span className="text-red-400">✗</span>{p}</li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 border border-green-100">
              <h3 className="font-semibold text-gray-900 mb-3">✅ With PoolPro</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                {["Today's route on your phone — address, pool info, last service notes", "Tap to log chemicals — amounts, readings, issues. Done in 30 seconds", "Customer portal: they see when you're coming, what was done", "Invoice auto-generates from service records. Send in one tap.", "Equipment log per pool: pump age, filter type, last replacement", "Add a tech? They log in and see their route instantly"].map((p, i) => (
                  <li key={i} className="flex items-start gap-2"><span className="text-green-500">✓</span>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14"><h2 className="text-3xl font-bold text-gray-900 mb-4">Everything a pool tech needs. Nothing they don&apos;t.</h2></div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <MapPin className="w-6 h-6 text-cyan-600" />, title: "Daily Route", desc: "Today's stops in order. Tap each address for customer info, pool specs, last service notes, and equipment status. Works offline." },
              { icon: <Droplets className="w-6 h-6 text-cyan-600" />, title: "Chemical Log", desc: "Quick tap to log pH, chlorine, alkalinity, salt levels and chemicals added. Auto-calculates needed doses based on pool size." },
              { icon: <ClipboardList className="w-6 h-6 text-cyan-600" />, title: "Service Records", desc: "Complete history per pool. What was done, when, by whom. Customer-facing service report emailed after each visit." },
              { icon: <FileText className="w-6 h-6 text-cyan-600" />, title: "Equipment Tracker", desc: "Log pump, filter, heater, and cleaner age and service history. Get alerts before equipment typically fails." },
              { icon: <DollarSign className="w-6 h-6 text-cyan-600" />, title: "Invoicing", desc: "Monthly invoices auto-generated from service records. Send via email. Accept payment via Stripe. Track paid/unpaid." },
              { icon: <Waves className="w-6 h-6 text-cyan-600" />, title: "Customer Portal", desc: "Customers log in to see upcoming service date, last service report, and invoices. Fewer calls to you." },
            ].map((f) => (
              <div key={f.title} className="p-6 border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
                <div className="mb-4">{f.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-20 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Pricing that makes sense for service businesses</h2>
          <p className="text-gray-600 mb-12">Save 3-5 hours/week on admin. One new customer covers a year of PoolPro.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Solo", price: "$39", period: "per month", limit: "1 technician", features: ["Unlimited customers", "Daily route view", "Chemical + service logging", "Auto-generate invoices", "Customer email reports", "Offline mode"], cta: "Start Free Trial", hi: false },
              { name: "Team", price: "$69", period: "per month", limit: "Up to 3 technicians", features: ["Everything in Solo", "Multi-tech route assignment", "Tech performance dashboard", "Customer portal", "Stripe payment acceptance", "Equipment age alerts"], cta: "Start Free Trial", hi: true },
              { name: "Company", price: "$129", period: "per month", limit: "Up to 8 technicians", features: ["Everything in Team", "Custom service report branding", "Route optimization", "Chemical cost tracking", "Advanced reporting + CSV export", "Priority support"], cta: "Start Free Trial", hi: false },
            ].map((plan) => (
              <div key={plan.name} className={`p-8 rounded-2xl border ${plan.hi ? "border-cyan-500 bg-cyan-600 shadow-lg scale-105" : "border-gray-200 bg-white"}`}>
                <div className={`text-sm font-semibold mb-2 ${plan.hi ? "text-cyan-200" : "text-gray-500"}`}>{plan.name}</div>
                <div className={`text-4xl font-bold mb-1 ${plan.hi ? "text-white" : "text-gray-900"}`}>{plan.price}</div>
                <div className={`text-sm mb-1 ${plan.hi ? "text-cyan-200" : "text-gray-500"}`}>{plan.period}</div>
                <div className={`text-xs font-medium mb-5 ${plan.hi ? "text-cyan-200" : "text-cyan-700"}`}>{plan.limit}</div>
                <ul className="space-y-3 mb-8 text-left">
                  {plan.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className={`w-4 h-4 shrink-0 mt-0.5 ${plan.hi ? "text-cyan-200" : "text-green-500"}`} />
                      <span className={`text-sm ${plan.hi ? "text-cyan-100" : "text-gray-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/auth/sign-up" className={`block text-center py-3 rounded-xl font-semibold ${plan.hi ? "bg-white text-cyan-600 hover:bg-cyan-50" : "bg-gray-900 text-white hover:bg-gray-800"}`}>{plan.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-cyan-700">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-3">Focus on pools. Not paperwork.</h2>
          <p className="text-cyan-200 mb-8">14-day free trial. Set up in 15 minutes.</p>
          <Link href="/auth/sign-up" className="inline-flex items-center gap-2 bg-white text-cyan-700 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-cyan-50">
            Start Free Trial <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-cyan-600 rounded flex items-center justify-center"><Waves className="w-3 h-3 text-white" /></div>
            <span className="text-white font-semibold">PoolPro</span>
          </div>
          <div className="flex gap-6 text-sm">
            <Link href="#features" className="hover:text-white">Features</Link>
            <Link href="#pricing" className="hover:text-white">Pricing</Link>
            <Link href="/auth/sign-up" className="hover:text-white">Start Free</Link>
          </div>
          <div className="text-sm">© 2026 PoolPro. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}

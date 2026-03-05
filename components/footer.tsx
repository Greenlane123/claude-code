import { Button } from "@/components/ui/button"
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="text-lg font-bold text-white">Green Lane Funding</h3>
            <p className="text-sm leading-relaxed">
              Helping businesses source the working capital they need to grow through our network of funders.
            </p>
            <Link href="/calculate-offer">
              <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-6 mt-2 group">
                Get Started
                <ArrowRight className="ml-2 h-3 w-3 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/services" className="hover:text-emerald-400 transition-colors">Merchant Cash Advances</Link></li>
              <li><Link href="/services" className="hover:text-emerald-400 transition-colors">SBA Financing</Link></li>
              <li><Link href="/services" className="hover:text-emerald-400 transition-colors">Equipment Financing</Link></li>
              <li><Link href="/services" className="hover:text-emerald-400 transition-colors">Working Capital</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className="hover:text-emerald-400 transition-colors">About Us</Link></li>
              <li><Link href="/partners" className="hover:text-emerald-400 transition-colors">Partner Program</Link></li>
              <li><Link href="/auth/login" className="hover:text-emerald-400 transition-colors">Partner Login</Link></li>
              <li><Link href="/contact" className="hover:text-emerald-400 transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-emerald-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-emerald-400 transition-colors">Terms</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                <a href="tel:+13072280406" className="hover:text-emerald-400 transition-colors">(307) 228-0406</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                <a href="mailto:apply@greenlanefunding.com" className="hover:text-emerald-400 transition-colors">apply@greenlanefunding.com</a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                <span>Atlanta, GA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs">&copy; 2025 Green Lane Funding. All rights reserved.</p>
          <p className="text-xs text-center md:text-right max-w-md">
            Green Lane Funding is the fintech arm of J.N.Y. Corp. Funding subject to approval and terms.
          </p>
        </div>
      </div>
    </footer>
  )
}

import Image from 'next/image';

export default function HomePage() {
  return (
    <div className="bg-white font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-[#F5F2EA] shadow-sm">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center">
            <Image
              src="/revuo-logo.png"
              alt="Revuo Logo"
              width={100}
              height={100}
              className="h-20 ml-4"
            />
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#how-it-works" className="text-[#111827] hover:text-gray-600 transition">
              How It Works
            </a>
            <a href="#security" className="text-[#111827] hover:text-gray-600 transition">
              Security
            </a>
            <a
              href="/login"
              className="bg-[#111827] text-white px-4 py-2 rounded-md hover:bg-gray-800 transition"
            >
              Login
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#F5F2EA] to-white py-16 md:py-24">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold text-[#111827] mb-6 leading-tight">
              Smarter Processes <br />
              for Advisers
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-md">
              Automate client communications and deliver exceptional service with
              <br />
              AI-powered review management.
            </p>
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
              <a
                href="/login"
                className="bg-[#111827] text-white px-6 py-3 rounded-md text-center hover:bg-gray-800 transition font-medium"
              >
                Login to Your Dashboard
              </a>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-[#111827] rounded-xl opacity-10"></div>
              <Image
                src="/dashboard-placeholder.png"
                alt="Financial Dashboard"
                width={640}
                height={360}
                className="relative rounded-lg shadow w-full max-w-md border-4 border-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#111827] mb-4">
              Streamline Your Review Process
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Three simple steps to transform your client communications
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                num: '1',
                title: 'Add Your Clients',
                text: 'Upload manually or import via CSV. We make onboarding effortless.',
              },
              {
                num: '2',
                title: 'Track Review Dates',
                text: 'Automatically flags when reviews are due. Never miss a deadline again.',
              },
              {
                num: '3',
                title: 'Secure Client Forms',
                text: 'Clients receive private links to answer and book meetings.',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-[#F5F2EA] p-8 rounded-xl text-center shadow hover:translate-y-[-5px] transition"
              >
                <div className="bg-[#111827] text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold">{step.num}</span>
                </div>
                <h3 className="text-xl font-semibold text-[#111827] mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Section */}
      <section className="py-16 bg-[#F5F2EA]">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h2 className="text-3xl font-bold text-[#111827] mb-6">Your AI-Powered Assistant</h2>
            <p className="text-gray-600 mb-6">
              Ask anything — get insights to enhance client reviews, suggest recommendations, or
              draft professional responses instantly.
            </p>
            <ul className="space-y-3 text-gray-700">
              <li>✔ Generate compliance-ready notes</li>
              <li>✔ Personalize communication at scale</li>
              <li>✔ Identify trends across your client base</li>
            </ul>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <Image
              src="/ai-placeholder.png"
              alt="AI Assistant"
              width={640}
              height={360}
              className="relative rounded-lg shadow w-full max-w-md"
            />
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-16 bg-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 md:pl-12 order-2 md:order-1">
            <h2 className="text-3xl font-bold text-[#111827] mb-6">Security You Can Trust</h2>
            <p className="text-gray-600 mb-6">
              We know financial data requires the highest protection. That's why we built Revuo with
              enterprise-grade security from day one.
            </p>
            <p className="text-gray-600 mb-6">
              Our platform is fully GDPR-compliant and uses enterprise-grade authentication with
              encrypted client links to ensure your data remains private and secure.
            </p>
            <p className="text-gray-600">
              Built by advisers, for advisers — with all the security features you need and none of
              the corporate bloat.
            </p>
          </div>
          <div className="md:w-1/2 order-1 md:order-2">
            <div className="relative bg-[#F5F2EA] rounded-xl p-6 shadow">
              <h3 className="font-semibold text-[#111827] mb-2">End-to-End Security</h3>
              <p className="text-sm text-gray-600">
                Military-grade encryption for all client data
              </p>
              <h3 className="font-semibold text-[#111827] mt-4 mb-2">GDPR Compliant</h3>
              <p className="text-sm text-gray-600">Built to meet all regulatory requirements</p>
              <h3 className="font-semibold text-[#111827] mt-4 mb-2">Secure Authentication</h3>
              <p className="text-sm text-gray-600">Industry-standard authentication protocols</p>
            </div>
          </div>
        </div>
      </section>

      {/* USP Section */}
      <section className="py-16 bg-[#F5F2EA]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-[#111827] mb-12">Why Revuo Works</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: '🚀',
                title: 'No Long Onboarding',
                text: 'Get started in minutes, not weeks. Our intuitive interface requires minimal training.',
              },
              {
                icon: '📦',
                title: 'Works Out-of-the-Box',
                text: 'No complex setup. Upload your client list and we handle the rest.',
              },
              {
                icon: '✏️',
                title: 'White-Label Ready',
                text: 'Brand Revuo as your own service.',
              },
            ].map((usp) => (
              <div key={usp.title} className="bg-white p-6 rounded-xl shadow">
                <div className="text-3xl mb-2">{usp.icon}</div>
                <h3 className="font-semibold text-lg text-[#111827] mb-2">{usp.title}</h3>
                <p className="text-gray-600">{usp.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-black text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Ready to Transform Your Advice Process?</h2>
          <p className="text-gray-300 max-w-2xl mx-auto mb-8">
            Join advisers who save hours every week with Revuo's smart client management platform.
          </p>
          <a
            href="/login"
            className="bg-white text-[#111827] px-8 py-3 rounded-md inline-block font-medium hover:bg-gray-100 transition"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-12">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <Image src="/revuo-logo.png" alt="Revuo Logo" width={80} height={80} className="h-16" />
          <div className="flex flex-col md:flex-row items-center space-y-3 md:space-y-0 md:space-x-8 text-sm">
            <a href="#" className="hover:text-white transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition">
              Terms of Service
            </a>
            <a href="mailto:hello@revuo.co.uk" className="hover:text-white transition">
              hello@revuo.co.uk
            </a>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>© {new Date().getFullYear()} Revuo. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
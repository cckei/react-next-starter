import { LocalePageProps, Language } from "@/app/types/locales";
import { getDictionary } from "@/app/[lang]/dictionaries";
import Scroll3DBackground from "@/app/components/Scroll3DBackground";

// You now have access to the current locale
// e.g. /en-US/products -> `lang` is "en-US"

export default async function Page({ params }: LocalePageProps) {
  const { lang } = await params
  
  const dictionary = await getDictionary(lang as Language)

  return (
    <div className="relative">
      <Scroll3DBackground />
      
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative z-10 text-white">
        <div className="text-center px-4">
          <h1 className="text-6xl md:text-8xl font-bold mb-6">
            Your Financial Future Starts Here
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            Empowering you with innovative financial solutions and expert guidance
          </p>
          <p className="text-lg md:text-xl">
            Trusted by thousands of clients worldwide
          </p>
        </div>
      </section>

      {/* Content Sections */}
      {/* dark bg */}
      <section className="min-h-screen flex items-center justify-center relative z-10 bg-black/20 backdrop-blur-sm text-white">
        <div className="max-w-4xl mx-auto px-4 py-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">About Our Company</h2>
          <p className="text-lg md:text-xl leading-relaxed mb-6">
            We are a leading financial services firm dedicated to helping individuals and businesses
            achieve their financial goals. With decades of combined experience, our team of expert
            advisors provides personalized financial planning, investment management, and wealth
            preservation strategies.
          </p>
          <p className="text-lg md:text-xl leading-relaxed mb-6">
            Our mission is to empower our clients with the knowledge and tools they need to make
            informed financial decisions. We believe in transparency, integrity, and building
            long-term relationships based on trust and exceptional service.
          </p>
        </div>
      </section>

      <section className="min-h-screen flex items-center justify-center relative z-10 text-white">
        <div className="max-w-4xl mx-auto px-4 py-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Our Services</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="p-6 bg-foreground/5 rounded-lg">
              <h3 className="text-2xl font-semibold mb-4">Investment Management</h3>
              <p className="text-lg">
                Comprehensive portfolio management tailored to your risk tolerance and financial objectives.
                We help you build and maintain a diversified investment strategy.
              </p>
            </div>
            <div className="p-6 bg-foreground/5 rounded-lg">
              <h3 className="text-2xl font-semibold mb-4">Financial Planning</h3>
              <p className="text-lg">
                Personalized financial roadmaps covering retirement planning, estate planning,
                tax optimization, and wealth accumulation strategies.
              </p>
            </div>
            <div className="p-6 bg-foreground/5 rounded-lg">
              <h3 className="text-2xl font-semibold mb-4">Risk Management</h3>
              <p className="text-lg">
                Protect your assets and loved ones with comprehensive insurance solutions and
                risk assessment strategies designed for your unique situation.
              </p>
            </div>
            <div className="p-6 bg-foreground/5 rounded-lg">
              <h3 className="text-2xl font-semibold mb-4">Business Advisory</h3>
              <p className="text-lg">
                Expert guidance for business owners on cash flow management, succession planning,
                and strategic financial decision-making to grow your enterprise.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-screen flex items-center justify-center relative z-10 bg-black/20 backdrop-blur-sm text-white">
        <div className="max-w-4xl mx-auto px-4 py-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Why Choose Us</h2>
          <p className="text-lg md:text-xl leading-relaxed mb-6">
            Our commitment to excellence and client success sets us apart. We combine cutting-edge
            financial technology with personalized service to deliver results that matter. Our
            advisors stay current with market trends and regulatory changes to provide you with
            the most relevant and effective financial strategies.
          </p>
          <p className="text-lg md:text-xl leading-relaxed mb-6">
            With a track record of helping clients navigate market volatility and achieve their
            long-term goals, we understand that every financial journey is unique. That's why we
            take the time to understand your specific needs, values, and aspirations before
            recommending any financial solution.
          </p>
          <div className="mt-8 grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">15+</div>
              <div className="text-lg">Years of Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <div className="text-lg">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">$2B+</div>
              <div className="text-lg">Assets Under Management</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <section className="min-h-screen flex items-center justify-center relative z-10 text-white">
        <div className="text-center px-4 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl md:text-2xl mb-8">
            Take the first step towards securing your financial future. Schedule a consultation
            with one of our expert advisors today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="btn-primary text-lg px-8 py-4">
              Schedule Consultation
            </button>
            <button className="border-2 border-primary text-primary px-8 py-4 rounded-md text-lg hover:bg-primary hover:text-white transition-colors">
              Learn More
            </button>
          </div>
          <p className="mt-8 text-sm">
            All investments carry risk. Past performance is not indicative of future results.
            Please consult with a qualified financial advisor before making investment decisions.
          </p>
        </div>
      </section>
    </div>
  )
}
export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-500 mb-10">
          Effective Date: January 21, 2026
        </p>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              1. Information We Collect
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Personal information (name, email, account details)</li>
              <li>Usage data (logs, interactions, analytics)</li>
              <li>Connected social media data (with your permission)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              2. How We Use Your Data
            </h2>
            <p>
              We use your data to operate, improve, and secure the TagGrowth
              platform, communicate with you, and provide support.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              3. Data Sharing
            </h2>
            <p>
              We do not sell your personal data. Data may be shared with trusted
              service providers or when required by law.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              4. Cookies
            </h2>
            <p>
              We use cookies to maintain sessions, analyze usage, and improve
              user experience. You can control cookies via your browser.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              5. Data Security
            </h2>
            <p>
              We apply reasonable security measures to protect your data, but no
              system can be completely secure.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              6. Your Rights
            </h2>
            <p>
              You may request access, correction, or deletion of your personal
              data by contacting us.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              7. Contact
            </h2>
            <p>
              If you have questions about this Privacy Policy, email us at{" "}
              <span className="font-medium">support@taggrowth.com</span>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

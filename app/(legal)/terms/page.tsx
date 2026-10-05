export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Terms & Conditions
        </h1>
        <p className="text-sm text-gray-500 mb-10">
          Effective Date: January 21, 2026
        </p>

        <div className="space-y-8 text-gray-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              1. About TagGrowth
            </h2>
            <p>
              TagGrowth is a social media management platform that allows users
              to manage, schedule, analyze, and optimize social media content
              across supported platforms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              2. Eligibility
            </h2>
            <p>
              You must be at least 18 years old to use TagGrowth. By using the
              Service, you confirm that you meet this requirement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              3. User Accounts
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>You are responsible for keeping your login details secure.</li>
              <li>You are responsible for all activity under your account.</li>
              <li>You must provide accurate and up-to-date information.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              4. Acceptable Use
            </h2>
            <p>You agree not to misuse the platform, including:</p>
            <ul className="list-disc pl-6 mt-2 space-y-2">
              <li>Violating laws or third-party platform policies</li>
              <li>Uploading harmful or malicious content</li>
              <li>Attempting unauthorized access</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              5. Third-Party Services
            </h2>
            <p>
              TagGrowth integrates with third-party platforms. We are not
              responsible for their availability, content, or policies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              6. Limitation of Liability
            </h2>
            <p>
              TagGrowth is provided “as is.” We are not liable for indirect or
              consequential damages resulting from your use of the Service.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              7. Contact
            </h2>
            <p>
              For questions about these Terms, contact us at{" "}
              <span className="font-medium">support@taggrowth.com</span>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

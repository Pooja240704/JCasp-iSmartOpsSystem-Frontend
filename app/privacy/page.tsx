/**
 * Privacy Statement Page
 */

import Link from 'next/link';

export const metadata = {
  title: 'Global Privacy Statement | ISmartOps',
  description: 'Global Privacy Statement for ISmartOps Security Management System',
};

export default function PrivacyStatementPage() {
  return (
    <div className="w-full min-h-screen bg-white dark:bg-gray-800 relative">
      {/* Logo text in the top-left corner */}
      <div className="absolute top-12 left-12 z-20">
        <Link href="/login">
          <span className="text-3xl font-extrabold tracking-tight text-blue-600 dark:text-blue-400 cursor-pointer hover:text-blue-700 dark:hover:text-blue-300">
            LOGO
          </span>
        </Link>
      </div>
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pt-24">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Global Privacy Statement
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              1. Introduction
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              ISmartOps ("we," "our," or "us") is committed to protecting your privacy. This Global 
              Privacy Statement explains how we collect, use, disclose, and safeguard your information 
              when you use our Security Management System (the "Service").
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Please read this privacy statement carefully. If you do not agree with the terms of this 
              privacy statement, please do not access the Service.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              2. Information We Collect
            </h2>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 mt-4">
              2.1 Personal Information
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              We may collect personal information that you voluntarily provide to us when you:
            </p>
            <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2 mb-4">
              <li>Register for an account</li>
              <li>Use the Service</li>
              <li>Contact us for support</li>
              <li>Subscribe to our communications</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              This information may include: name, email address, phone number, job title, company 
              information, and any other information you choose to provide.
            </p>

            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 mt-4">
              2.2 Automatically Collected Information
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              When you access the Service, we may automatically collect certain information about your 
              device, including:
            </p>
            <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2 mb-4">
              <li>IP address</li>
              <li>Browser type and version</li>
              <li>Operating system</li>
              <li>Access times and dates</li>
              <li>Pages viewed and actions taken within the Service</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              3. How We Use Your Information
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2 mb-4">
              <li>Provide, maintain, and improve the Service</li>
              <li>Process your transactions and manage your account</li>
              <li>Send you administrative information, including updates to our terms and policies</li>
              <li>Respond to your comments, questions, and requests</li>
              <li>Monitor and analyze usage patterns and trends</li>
              <li>Detect, prevent, and address technical issues and security threats</li>
              <li>Comply with legal obligations and protect our rights</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              4. Information Sharing and Disclosure
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              We do not sell, trade, or rent your personal information to third parties. We may share 
              your information only in the following circumstances:
            </p>
            <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2 mb-4">
              <li>
                <strong>Service Providers:</strong> We may share information with third-party service 
                providers who perform services on our behalf, such as hosting, data analysis, and customer service.
              </li>
              <li>
                <strong>Legal Requirements:</strong> We may disclose information if required by law, 
                court order, or government regulation, or if we believe disclosure is necessary to protect 
                our rights or comply with a judicial proceeding.
              </li>
              <li>
                <strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of 
                assets, your information may be transferred as part of that transaction.
              </li>
              <li>
                <strong>With Your Consent:</strong> We may share your information with your explicit consent 
                or at your direction.
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              5. Data Security
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              We implement appropriate technical and organizational security measures to protect your 
              personal information against unauthorized access, alteration, disclosure, or destruction. 
              These measures include:
            </p>
            <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2 mb-4">
              <li>Encryption of data in transit and at rest</li>
              <li>Regular security assessments and updates</li>
              <li>Access controls and authentication mechanisms</li>
              <li>Employee training on data protection</li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              However, no method of transmission over the Internet or electronic storage is 100% secure. 
              While we strive to use commercially acceptable means to protect your information, we cannot 
              guarantee absolute security.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              6. Your Privacy Rights
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Depending on your location, you may have certain rights regarding your personal information, including:
            </p>
            <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2 mb-4">
              <li>
                <strong>Access:</strong> The right to request access to your personal information
              </li>
              <li>
                <strong>Correction:</strong> The right to request correction of inaccurate or incomplete information
              </li>
              <li>
                <strong>Deletion:</strong> The right to request deletion of your personal information
              </li>
              <li>
                <strong>Portability:</strong> The right to receive your personal information in a structured, 
                commonly used format
              </li>
              <li>
                <strong>Objection:</strong> The right to object to processing of your personal information
              </li>
              <li>
                <strong>Restriction:</strong> The right to request restriction of processing
              </li>
            </ul>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              To exercise these rights, please contact us using the information provided in the Contact 
              section below.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              7. Data Retention
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              We retain your personal information for as long as necessary to fulfill the purposes outlined 
              in this Privacy Statement, unless a longer retention period is required or permitted by law. 
              When we no longer need your information, we will securely delete or anonymize it.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              8. International Data Transfers
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Your information may be transferred to and processed in countries other than your country of 
              residence. These countries may have data protection laws that differ from those in your country. 
              We take appropriate safeguards to ensure that your information receives an adequate level of 
              protection regardless of where it is processed.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              9. Children's Privacy
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              The Service is not intended for individuals under the age of 18. We do not knowingly collect 
              personal information from children. If you become aware that a child has provided us with 
              personal information, please contact us, and we will take steps to delete such information.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              10. Changes to This Privacy Statement
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              We may update this Privacy Statement from time to time. We will notify you of any changes 
              by posting the new Privacy Statement on this page and updating the "Last updated" date. 
              We encourage you to review this Privacy Statement periodically for any changes.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              Changes to this Privacy Statement are effective when they are posted on this page. Your 
              continued use of the Service after any changes constitutes your acceptance of the updated 
              Privacy Statement.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              11. Contact Us
            </h2>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              If you have any questions, concerns, or requests regarding this Privacy Statement or our 
              privacy practices, please contact us through the appropriate channels provided in the Service.
            </p>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
              For users in the European Economic Area (EEA), you also have the right to lodge a complaint 
              with your local data protection authority if you believe we have not addressed your concerns adequately.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

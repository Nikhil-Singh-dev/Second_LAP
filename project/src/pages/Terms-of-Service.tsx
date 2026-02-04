import React from 'react';

const TermsOfService = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Terms of Service</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-gray-600 mb-6">
            <strong>Last updated:</strong> January 1, 2025
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Welcome to Nikank Laptop. These Terms of Service ("Terms") govern your use of our website and services for buying and selling second-hand laptops. By accessing or using our platform, you agree to be bound by these Terms and our Privacy Policy.
            </p>
            <p className="text-gray-700 leading-relaxed">
              If you do not agree with these Terms, please do not use our services. We reserve the right to modify these Terms at any time, and your continued use constitutes acceptance of any changes.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Service Description</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Nikank Laptop is an online marketplace that facilitates the buying and selling of second-hand laptops between users. We provide a platform for users to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 leading-relaxed space-y-1">
              <li>List laptops for sale with detailed descriptions and pricing</li>
              <li>Browse and search for available laptops</li>
              <li>Communicate with other users regarding transactions</li>
              <li>Process payments securely through our platform</li>
              <li>Access customer support and dispute resolution services</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. User Registration and Accounts</h2>
            
            <h3 className="text-xl font-medium text-gray-900 mb-3">3.1 Account Creation</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              To use our services, you must create an account by providing accurate, current, and complete information. You are responsible for maintaining the confidentiality of your account credentials and for all activities under your account.
            </p>

            <h3 className="text-xl font-medium text-gray-900 mb-3">3.2 Eligibility</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              You must be at least 18 years old to use our services. By using our platform, you represent that you have the legal capacity to enter into binding agreements.
            </p>

            <h3 className="text-xl font-medium text-gray-900 mb-3">3.3 Account Verification</h3>
            <p className="text-gray-700 leading-relaxed">
              We may require identity verification for certain transactions or account activities. Failure to provide requested verification may result in account restrictions.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Seller Responsibilities</h2>
            
            <h3 className="text-xl font-medium text-gray-900 mb-3">4.1 Accurate Listings</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Sellers must provide accurate, complete, and truthful descriptions of laptops, including:
            </p>
            <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
              <li>Brand, model, and specifications</li>
              <li>Physical condition and any defects</li>
              <li>Age and usage history</li>
              <li>Included accessories and software</li>
              <li>Clear, recent photographs</li>
            </ul>

            <h3 className="text-xl font-medium text-gray-900 mb-3">4.2 Legal Ownership</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Sellers must have legal ownership of listed items and the right to sell them. Stolen, counterfeit, or illegally obtained items are strictly prohibited.
            </p>

            <h3 className="text-xl font-medium text-gray-900 mb-3">4.3 Data Security</h3>
            <p className="text-gray-700 leading-relaxed">
              Sellers must ensure that all personal data is completely removed from laptops before sale, including performing factory resets and data wiping procedures.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. Buyer Responsibilities</h2>
            
            <h3 className="text-xl font-medium text-gray-900 mb-3">5.1 Due Diligence</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Buyers are responsible for thoroughly reviewing laptop listings, asking relevant questions, and making informed purchasing decisions.
            </p>

            <h3 className="text-xl font-medium text-gray-900 mb-3">5.2 Payment</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Buyers must complete payment through our secure platform before delivery. Alternative payment methods outside our platform are not recommended and are at your own risk.
            </p>

            <h3 className="text-xl font-medium text-gray-900 mb-3">5.3 Inspection Period</h3>
            <p className="text-gray-700 leading-relaxed">
              Buyers have 48 hours from delivery to inspect the laptop and report any significant discrepancies from the listing description.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Transactions and Payments</h2>
            
            <h3 className="text-xl font-medium text-gray-900 mb-3">6.1 Payment Processing</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              All payments are processed securely through our trusted payment partners. We accept major credit cards, debit cards, and digital payment methods.
            </p>

            <h3 className="text-xl font-medium text-gray-900 mb-3">6.2 Service Fees</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              We charge a service fee for successful transactions. Current fee structure:
            </p>
            <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
              <li>Seller fee: 3% of sale price</li>
              <li>Payment processing fee: 2.5% of transaction amount</li>
              <li>No fees for buyers</li>
            </ul>

            <h3 className="text-xl font-medium text-gray-900 mb-3">6.3 Refunds and Returns</h3>
            <p className="text-gray-700 leading-relaxed">
              We offer a 7-day return policy for items that significantly differ from their description. Return shipping costs may apply. Digital downloads and customized items are non-returnable.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Prohibited Activities</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              The following activities are strictly prohibited on our platform:
            </p>
            <ul className="list-disc pl-6 text-gray-700 leading-relaxed space-y-1">
              <li>Selling stolen, counterfeit, or illegally obtained items</li>
              <li>Creating fake listings or providing false information</li>
              <li>Engaging in fraudulent or deceptive practices</li>
              <li>Harassing, threatening, or abusing other users</li>
              <li>Attempting to circumvent our fee structure</li>
              <li>Using the platform for illegal purposes</li>
              <li>Spamming or sending unsolicited messages</li>
              <li>Interfering with platform operations or security</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Dispute Resolution</h2>
            
            <h3 className="text-xl font-medium text-gray-900 mb-3">8.1 Platform Mediation</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              In case of disputes between buyers and sellers, we provide mediation services to help reach a fair resolution. Both parties must cooperate in the dispute resolution process.
            </p>

            <h3 className="text-xl font-medium text-gray-900 mb-3">8.2 Resolution Timeline</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Disputes must be reported within 7 days of transaction completion. We aim to resolve disputes within 10-15 business days.
            </p>

            <h3 className="text-xl font-medium text-gray-900 mb-3">8.3 Final Decision</h3>
            <p className="text-gray-700 leading-relaxed">
              Our dispute resolution decisions are binding. If mediation fails, parties may pursue legal remedies in accordance with applicable law.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Limitation of Liability</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Nikank Laptop acts as an intermediary platform. We are not responsible for:
            </p>
            <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
              <li>The quality, condition, or functionality of listed laptops</li>
              <li>The accuracy of user-provided information</li>
              <li>Delivery delays or shipping issues</li>
              <li>Disputes between buyers and sellers</li>
              <li>Data loss or security breaches on sold devices</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              Our total liability is limited to the service fees paid for the specific transaction in question.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Account Termination</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              We reserve the right to suspend or terminate accounts for violations of these Terms, including but not limited to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
              <li>Repeated policy violations</li>
              <li>Fraudulent activity</li>
              <li>Failure to pay fees</li>
              <li>Abuse of other users</li>
            </ul>
            <p className="text-gray-700 leading-relaxed">
              Users may also terminate their accounts at any time by contacting customer support.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Governing Law</h2>
            <p className="text-gray-700 leading-relaxed">
              These Terms are governed by the laws of India. Any disputes arising from these Terms or your use of our services will be subject to the exclusive jurisdiction of courts in New Delhi, India.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. Contact Information</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              For questions about these Terms of Service, please contact us:
            </p>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700"><strong>Email:</strong> legal@nikanklaptop.com</p>
              <p className="text-gray-700"><strong>Phone:</strong> +91 9876543210</p>
              <p className="text-gray-700"><strong>Address:</strong> Nikank Laptop, New Delhi, India</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
import React from 'react';
import { AdSenseBanner } from './AdSenseBanner';

export const PublisherContent: React.FC = () => {
  return (
    <section className="publisher-section no-print" aria-label="Invoicing Guide and Resources">
      <div className="publisher-container">
        {/* Invoicing Guide */}
        <article id="invoicing-guide" className="publisher-card">
          <header className="publisher-article-header">
            <span className="publisher-badge">Invoicing Guide</span>
            <h2>How to Create Clear, Professional Invoices for Event &amp; Equipment Rentals</h2>
            <p className="publisher-lead">
              Whether you manage an audio-visual production team, sound and lighting rental company,
              or freelance event service, clear billing builds client trust and prevents payment disputes.
              Receipt &amp; Invoice Studio helps you prepare itemized invoices, track deposits, and share
              print-ready documents in seconds.
            </p>
          </header>

          <div className="publisher-grid-2">
            <div className="publisher-block">
              <h3>1. Essential Details Every Event Invoice Needs</h3>
              <p>
                A complete invoice should always include a unique invoice number, issue or event date,
                customer contact details, and the event venue. Recording the service type—such as a
                wedding reception, corporate conference, or live concert—helps both your team and your
                client match the paperwork to the booking schedule.
              </p>
            </div>

            <div className="publisher-block">
              <h3>2. Itemizing Equipment Packages &amp; Services</h3>
              <p>
                Instead of listing a single lump sum, break down each package into clear line items
                with quantities and unit prices. Separating sound systems, stage lighting rigs, LED
                screens, fog machines, and technician labor makes it easy for clients to review what is
                included and request additions without confusion.
              </p>
            </div>

            <div className="publisher-block">
              <h3>3. Tracking Deposits, Discounts, and Balance Due</h3>
              <p>
                Event rentals commonly require an upfront booking deposit. By entering the agreed
                discount and deposit amount separately, your invoice automatically calculates the
                subtotal, grand total, and remaining balance due on event day. This transparency keeps
                accounting accurate and avoids misunderstandings at settlement.
              </p>
            </div>

            <div className="publisher-block">
              <h3>4. Choosing Between Mobile Slip &amp; A4 Paper</h3>
              <p>
                Use the <strong>Mobile Slip (390px)</strong> layout when sending quick receipt images
                over messaging apps like Telegram, WhatsApp, or Messenger. Switch to{' '}
                <strong>A4 Paper</strong> when printing physical copies for corporate accounting,
                formal event contracts, or multi-item equipment manifests.
              </p>
            </div>
          </div>
        </article>

        {/* AdSense Banner placed within editorial publisher content */}
        <AdSenseBanner className="publisher-adsense" format="auto" />

        {/* Frequently Asked Questions */}
        <article id="faq" className="publisher-card">
          <header className="publisher-article-header">
            <span className="publisher-badge">FAQ</span>
            <h2>Frequently Asked Questions</h2>
          </header>

          <div className="faq-list">
            <div className="faq-item">
              <h3>Where is my invoice and company data stored?</h3>
              <p>
                All invoice fields, company profile settings, and uploaded payment QR codes are stored
                locally in your browser using <code>localStorage</code>. Nothing is uploaded to an
                external server, giving you instant autosave and full control over your business data.
              </p>
            </div>

            <div className="faq-item">
              <h3>How do I export an invoice as a PDF or JPG image?</h3>
              <p>
                Click <strong>Print / PDF</strong> in the top toolbar to open your browser&apos;s print
                dialog and choose &ldquo;Save as PDF.&rdquo; If you prefer a high-resolution image for
                mobile messaging, click <strong>Save Image</strong> to download a crisp JPG file.
              </p>
            </div>

            <div className="faq-item">
              <h3>Can I customize the store name, address, and bank details?</h3>
              <p>
                Yes. Click <strong>Settings</strong> in the header to update your logo badge, business
                name, phone number, address, bank account, service tags, and footer notice. Your
                changes are saved automatically for future invoices.
              </p>
            </div>

            <div className="faq-item">
              <h3>How do I add a bank QR code for fast customer payments?</h3>
              <p>
                In the Payment QR Code section of the editor—or directly on the QR placeholder in the
                invoice preview—upload a PNG or JPG image of your bank QR code. It will appear on both
                printed PDFs and exported JPG receipts.
              </p>
            </div>
          </div>
        </article>

        {/* About, Privacy Policy & Terms */}
        <footer id="legal" className="publisher-footer">
          <div className="publisher-grid-2">
            <div className="publisher-block">
              <h3>About Receipt &amp; Invoice Studio</h3>
              <p>
                Receipt &amp; Invoice Studio is a free web-based billing utility built by{' '}
                <strong>Nin Lighting Sound</strong> to help event production teams, rental vendors,
                and small businesses generate clean, accurate receipts without complex accounting
                software.
              </p>
              <p className="publisher-contact">
                Contact: <strong>011 300 839</strong> • Siem Reap, Cambodia
              </p>
            </div>

            <div className="publisher-block">
              <h3>Privacy Policy &amp; Terms of Use</h3>
              <p>
                Your invoice data remains private in your local browser storage. This site uses
                Google AdSense to serve advertisements; Google and its partners may use cookies to
                display ads based on prior visits to this or other websites. You may opt out of
                personalized advertising by visiting Google Ads Settings.
              </p>
              <p>
                This tool is provided &ldquo;as is&rdquo; for preparing receipts and estimates. Users
                are responsible for verifying final totals, tax obligations, and payment records.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
};

"use client";

import { DONATE_URL } from '../shared/donate'
import './ContributeFooter.css'

interface ContributeFooterProps {
  /** The contributing guide, where contributors choose how to contribute (wizard or git). */
  contributeUrl?: string;
  donateUrl?: string;
}

export function ContributeFooter({
  contributeUrl = "/contribute/contributing",
  donateUrl = DONATE_URL
}: ContributeFooterProps) {
  return (
    <div className="contribute-footer">
      <div className="contribute-footer-content">
        <h3 className="contribute-footer-title">Help us improve!</h3>
        <p className="contribute-footer-text">
          Spotted an error or have ideas to enhance this content?
        </p>
        <p className="contribute-footer-subtitle">
          Your contributions are valuable to us.
        </p>
        <div className="contribute-footer-actions">
          <a
            href={contributeUrl}
            className="contribute-footer-button"
          >
            ✏️ Contribute today!
          </a>
          <a
            href={donateUrl}
            className="contribute-footer-button"
            target="_blank"
            rel="noopener noreferrer"
          >
            💜 Keep this work funded
          </a>
        </div>
        <p className="contribute-footer-note">
          Short on time? Supporting SEAL keeps the Frameworks free and independent.
        </p>
      </div>
    </div>
  );
}

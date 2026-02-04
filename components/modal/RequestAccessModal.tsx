'use client';

import { useState } from 'react';
import ModalWrapper from './ModalWrapper';

interface Props {
  assetName: string;
  onClose: () => void;
}

export default function RequestAccessModal({ assetName, onClose }: Props) {
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!reason.trim()) return;
    setSubmitted(true);
  };

  return (
    <ModalWrapper onClose={onClose}>
      {!submitted ? (
        <>
          <h2 className="text-xl font-semibold mb-2">
            Request Access
          </h2>
          <p className="text-gray-500 mb-6">
            Why do you need access to <strong>{assetName}</strong>?
          </p>

          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Explain why you need access..."
            className="w-full h-28 border rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
          />

          <div className="flex justify-end gap-3 mt-6">
            <button
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>

            <button
              onClick={handleSubmit}
              className="px-4 py-2 bg-black text-white rounded"
            >
              Submit Request
            </button>
          </div>
        </>
      ) : (
        <>
          <h2 className="text-xl font-semibold mb-3">
            Request Sent 🎉
          </h2>

          <p className="text-gray-600 mb-6">
            Your access request has been sent successfully.
            You’ll be notified once it’s reviewed.
          </p>

          <div className="flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-black text-white rounded"
            >
              Close
            </button>
          </div>
        </>
      )}
    </ModalWrapper>
  );
}

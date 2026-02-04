'use client';

import { useState } from 'react';
import { Asset } from '@/types/asset';
import ModalWrapper from './ModalWrapper';

import KPIContent from '../asset-details/KPIContent';
import DataVizContent from '../asset-details/DataVizContent';
import LayoutContent from '../asset-details/LayoutContent';
import StoryboardContent from '../asset-details/StoryboardContent';
import RequestAccessModal from './RequestAccessModal';

export default function AssetModal({
  asset,
  onClose,
}: {
  asset: Asset;
  onClose: () => void;
}) {
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [copied, setCopied] = useState(false);

  // 🔗 Copy link handler
  const handleCopyLink = () => {
    const link = `${window.location.origin}/asset/${asset.id}`;
    navigator.clipboard.writeText(link);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <>
      <ModalWrapper onClose={onClose}>
        {/* Header */}
        <h2 className="text-xl font-bold">{asset.name}</h2>
        <p className="text-gray-500 mb-4">{asset.description}</p>

        {/* Type-specific content */}
        {asset.type === 'KPI' && <KPIContent asset={asset} />}
        {asset.type === 'DATAVIZ' && <DataVizContent asset={asset} />}
        {asset.type === 'LAYOUT' && <LayoutContent asset={asset} />}
        {asset.type === 'STORYBOARD' && <StoryboardContent asset={asset} />}

        {/* Actions */}
        <div className="mt-6 flex justify-between items-center">
          <div className="flex gap-3">
            <button className="px-4 py-2 border rounded text-sm">
              {asset.isFavorite ? 'Unfavorite' : 'Favorite'}
            </button>

            <button
              onClick={handleCopyLink}
              className="px-4 py-2 border rounded text-sm"
            >
              {copied ? 'Link Copied!' : 'Copy Link'}
            </button>
          </div>

          {!asset.hasAccess && (
            <button
              onClick={() => setShowRequestModal(true)}
              className="px-4 py-2 bg-black text-white rounded text-sm"
            >
              Request Access
            </button>
          )}
        </div>
      </ModalWrapper>

      {/* Request Access Modal */}
      {showRequestModal && (
        <RequestAccessModal
          assetName={asset.name}
          onClose={() => setShowRequestModal(false)}
        />
      )}
    </>
  );
}

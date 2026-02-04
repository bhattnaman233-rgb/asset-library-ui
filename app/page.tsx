'use client';

import { useState } from 'react';
import { assets } from '@/data/assets';
import { Asset, AssetType } from '@/types/asset';

import LibraryHeader from '@/components/library/LibraryHeader';
import SearchBar from '@/components/library/SearchBar';
import AssetTabs from '@/components/library/AssetTabs';
import AssetSection from '@/components/library/AssetSection';
import AssetModal from '@/components/modal/AssetModal';

export default function LibraryPage() {
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState<AssetType | 'ALL'>('ALL');
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);

  // 🔍 Search filter
  const searchedAssets = assets.filter(asset =>
    asset.name.toLowerCase().includes(search.toLowerCase())
  );

  // 🗂️ Tab filter
  const filteredAssets =
    activeTab === 'ALL'
      ? searchedAssets
      : searchedAssets.filter(asset => asset.type === activeTab);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <LibraryHeader />

      {/* Search */}
      <SearchBar value={search} onChange={setSearch} />

      {/* Tabs */}
      <AssetTabs active={activeTab} onChange={setActiveTab} />

      {/* Asset list */}
      <AssetSection
        title={activeTab === 'ALL' ? 'Featured' : activeTab}
        assets={filteredAssets}
        onSelect={setSelectedAsset}
      />

      {/* Modal */}
      {selectedAsset && (
        <AssetModal
          asset={selectedAsset}
          onClose={() => setSelectedAsset(null)}
        />
      )}
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import {
  Camera,
  Check,
  Crown,
  FileText,
  RotateCcw,
  Search,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  ALL_VARIANTS_ORDER,
  SEASON_VARIANTS,
  TABS,
  type SeasonKey,
  type Spirit,
  type TabKey,
} from './data/spiritsData';
import {
  calculateProgress,
  cycleCollectionState,
  getSpiritsForTab,
  getSpiritState,
  isVariantActive,
  migrateProgressMap,
  migrateTabKey,
  migrateVariantFilter,
  setVariantProgress,
  type CollectionState,
  type ProgressMap,
  type StatusFilter,
} from './utils/trackerLogic';
import { MatrixTable } from './components/MatrixTable';
import { HorizontalVariantView } from './components/HorizontalVariantView';
import { SpriteGarden } from './components/SpriteGarden';
import { SpiritModal } from './components/SpiritModal';
import { DiscordTextModal } from './components/DiscordTextModal';

type CaptureScope = 'all' | 'owned' | 'none' | 'mastered' | 'not-mastered';

const STORAGE_KEYS = {
  progress: 'fortnite_spirits_progress',
  tab: 'fortnite_spirits_tab',
  zoom: 'fortnite_spirits_zoom',
  variant: 'fortnite_spirits_variant',
  rarity: 'fortnite_spirits_rarity',
  status: 'fortnite_spirits_status',
  captureScope: 'fortnite_spirits_capture_scope',
};

function readInitialProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.progress);
    return raw ? migrateProgressMap(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}

function readInitialZoom(): number {
  const parsed = parseFloat(localStorage.getItem(STORAGE_KEYS.zoom) ?? '1');
  if (!Number.isFinite(parsed)) return 1.0;
  return Math.min(Math.max(0.5, Math.round(parsed * 10) / 10), 1.8);
}

function migrateLegacyStatusFilter(raw: string | null): StatusFilter {
  if (raw === 'collected') return 'owned';
  if (raw === 'owned' || raw === 'mastered' || raw === 'none' || raw === 'not-mastered') {
    return raw;
  }
  return 'all';
}

function migrateLegacyCaptureScope(raw: string | null): CaptureScope {
  if (raw === 'collected') return 'owned';
  if (raw === 'uncollected') return 'none';
  if (raw === 'owned' || raw === 'none' || raw === 'mastered' || raw === 'not-mastered') {
    return raw;
  }
  return 'all';
}

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabKey>(() =>
    migrateTabKey(localStorage.getItem(STORAGE_KEYS.tab)),
  );
  const [lastSeasonTab, setLastSeasonTab] = useState<SeasonKey>(() => {
    const t = migrateTabKey(localStorage.getItem(STORAGE_KEYS.tab));
    return t === 'Garden' ? 'IS1' : t;
  });
  const [progress, setProgress] = useState<ProgressMap>(readInitialProgress);
  const [zoom, setZoom] = useState<number>(readInitialZoom);
  const [searchQuery, setSearchQuery] = useState('');
  const [variantFilter, setVariantFilter] = useState<string>(() =>
    migrateVariantFilter(localStorage.getItem(STORAGE_KEYS.variant)),
  );
  const [rarityFilter, setRarityFilter] = useState<string>(
    () => localStorage.getItem(STORAGE_KEYS.rarity) || 'all',
  );
  const [statusFilter, setStatusFilter] = useState<StatusFilter>(() =>
    migrateLegacyStatusFilter(localStorage.getItem(STORAGE_KEYS.status)),
  );
  const [captureScope, setCaptureScope] = useState<CaptureScope>(() =>
    migrateLegacyCaptureScope(localStorage.getItem(STORAGE_KEYS.captureScope)),
  );

  const [isExportingPng, setIsExportingPng] = useState(false);
  const [captureOverrideStatus, setCaptureOverrideStatus] = useState<StatusFilter | null>(null);
  const [discordModalOpen, setDiscordModalOpen] = useState(false);
  const [modalSelection, setModalSelection] = useState<{
    spirit: Spirit;
    variantName: string;
  } | null>(null);

  const captureRef = useRef<HTMLDivElement>(null);

  // Auto-save state changes to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.progress, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.tab, currentTab);
  }, [currentTab]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.zoom, String(zoom));
  }, [zoom]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.variant, variantFilter);
  }, [variantFilter]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.rarity, rarityFilter);
  }, [rarityFilter]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.status, statusFilter);
  }, [statusFilter]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.captureScope, captureScope);
  }, [captureScope]);

  // Keep document body synced with active season/garden theme
  useEffect(() => {
    const themeClass = `theme-${currentTab.toLowerCase()}`;
    document.body.className = themeClass;
  }, [currentTab]);

  const activeSpirits = useMemo(() => getSpiritsForTab(currentTab), [currentTab]);
  const stats = useMemo(
    () => calculateProgress(activeSpirits, progress),
    [activeSpirits, progress],
  );

  const effectiveStatusFilter: StatusFilter = captureOverrideStatus ?? statusFilter;

  const matchedSearchVariant = useMemo(() => {
    if (currentTab === 'Garden') return undefined;
    const q = searchQuery.toLowerCase().trim();
    if (!q) return undefined;
    return SEASON_VARIANTS[currentTab].find((v) => v.toLowerCase() === q);
  }, [currentTab, searchQuery]);

  const activeHorizontalVariant =
    currentTab !== 'Garden'
      ? variantFilter !== 'all'
        ? variantFilter
        : matchedSearchVariant ?? null
      : null;

  const handleSwitchTab = (tab: TabKey) => {
    setCurrentTab(tab);
    if (tab !== 'Garden') {
      setLastSeasonTab(tab);
    }
    setSearchQuery('');
  };

  const handleToggleVariant = (spiritId: string, variantName: string) => {
    if (currentTab === 'Garden') return;
    const spirit = activeSpirits.find((s) => s.id === spiritId);
    if (!spirit || !isVariantActive(spirit, variantName)) return;

    const currentState = getSpiritState(progress, spiritId, variantName);
    const nextState = cycleCollectionState(currentState);
    setProgress((prev) => setVariantProgress(prev, spiritId, variantName, nextState));
  };

  const handleSetSpiritState = (spiritId: string, targetState: CollectionState) => {
    if (currentTab === 'Garden') return;
    const spirit = activeSpirits.find((s) => s.id === spiritId);
    if (!spirit) return;

    setProgress((prev) => {
      let next = { ...prev };
      for (const vName of SEASON_VARIANTS[spirit.season]) {
        if (isVariantActive(spirit, vName)) {
          next = setVariantProgress(next, spiritId, vName, targetState);
        }
      }
      return next;
    });
  };

  const handleSetTabState = (targetState: CollectionState) => {
    if (currentTab === 'Garden') return;
    setProgress((prev) => {
      let next = { ...prev };
      for (const spirit of activeSpirits) {
        for (const vName of SEASON_VARIANTS[spirit.season]) {
          if (isVariantActive(spirit, vName)) {
            next = setVariantProgress(next, spirit.id, vName, targetState);
          }
        }
      }
      return next;
    });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setVariantFilter('all');
    setRarityFilter('all');
    setStatusFilter('all');
  };

  const handleExportPng = async () => {
    if (!captureRef.current || isExportingPng) return;

    const targetScope: CaptureScope = currentTab === 'Garden' ? 'all' : captureScope;
    const prevZoom = zoom;
    setIsExportingPng(true);
    setZoom(1.0);
    setCaptureOverrideStatus(targetScope as StatusFilter);

    await new Promise((resolve) => setTimeout(resolve, 120));

    try {
      const dataUrl = await toPng(captureRef.current, {
        pixelRatio: 1.5,
        backgroundColor: getComputedStyle(document.body).backgroundColor || '#0C0A14',
      });
      const link = document.createElement('a');
      link.download = `spritepedia-${currentTab.toLowerCase()}-${targetScope}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('PNG capture error:', err);
    } finally {
      setCaptureOverrideStatus(null);
      setZoom(prevZoom);
      setIsExportingPng(false);
    }
  };

  const themeClass = `theme-${currentTab.toLowerCase()}`;
  const isGarden = currentTab === 'Garden';

  return (
    <div className={`${themeClass} min-h-screen w-full px-3 py-5 sm:px-6 sm:py-7 flex justify-center transition-colors duration-300`}>
      <div className="w-full max-w-[1680px] rounded-2xl bg-[var(--panel-bg)] border border-[var(--border-color)] shadow-[0_18px_45px_rgba(0,0,0,0.55)] p-4 sm:p-7 flex flex-col gap-5">
        {/* Header */}
        <header className="flex flex-wrap items-baseline justify-between gap-3">
          <h1 className="font-display font-black text-3xl sm:text-4xl tracking-tight text-white drop-shadow-[0_2px_12px_var(--accent-glow)]">
            Spritepedia
          </h1>
          <span className="text-xs font-semibold text-[var(--text-muted)]">
            {TABS.find((t) => t.key === currentTab)?.fullTitle}
          </span>
        </header>

        {/* Season & Garden Tabs */}
        <nav aria-label="Seasons and Garden" className="flex flex-wrap gap-2.5">
          {TABS.map((tab) => {
            const isActive = currentTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                title={tab.fullTitle}
                onClick={() => handleSwitchTab(tab.key)}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[var(--accent-color)] text-white border-[var(--accent-color)] shadow-[0_4px_16px_var(--accent-glow)]'
                    : 'bg-white/5 text-[var(--text-muted)] border-[var(--border-color)] hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Actions Bar */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Image Capture + Scope */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              disabled={isExportingPng}
              onClick={handleExportPng}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold bg-[var(--accent-color)] text-white shadow-[0_2px_10px_var(--accent-glow)] hover:opacity-90 disabled:opacity-60 transition-opacity cursor-pointer whitespace-nowrap"
            >
              <Camera className="w-4 h-4" />
              {isExportingPng ? 'Capturing...' : 'Take Capture'}
            </button>

            <select
              aria-label="Capture Scope"
              value={isGarden ? 'all' : captureScope}
              disabled={isGarden}
              onChange={(e) => setCaptureScope(e.target.value as CaptureScope)}
              className="bg-black/35 border border-[var(--border-color)] text-white px-3 py-2.5 rounded-lg text-xs font-semibold outline-none disabled:opacity-50 cursor-pointer"
            >
              <option value="all">Mode: All Spirits</option>
              <option value="owned">Mode: Owned</option>
              <option value="none">Mode: Missing</option>
              <option value="mastered">Mode: Mastered Only</option>
              <option value="not-mastered">Mode: Not Mastered</option>
            </select>
          </div>

          {/* Discord Text Export Button */}
          <button
            type="button"
            onClick={() => setDiscordModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold bg-[#5865F2] hover:bg-[#4752C4] text-white shadow-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            <FileText className="w-4 h-4" />
            Discord Text
          </button>

          {/* Zoom Controls */}
          <div className="flex items-center gap-1 bg-black/35 border border-[var(--border-color)] px-2 py-1 rounded-lg">
            <button
              type="button"
              aria-label="Zoom Out"
              onClick={() => setZoom((z) => Math.max(0.5, Math.round((z - 0.1) * 10) / 10))}
              className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono-tabular text-xs font-extrabold text-white min-w-[44px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              aria-label="Zoom In"
              onClick={() => setZoom((z) => Math.min(1.8, Math.round((z + 0.1) * 10) / 10))}
              className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              aria-label="Reset Zoom"
              onClick={() => setZoom(1.0)}
              className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Bulk Season Actions (disabled in Garden so Garden stays read-only overview per dev) */}
          <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
            <button
              type="button"
              disabled={isGarden}
              onClick={() => handleSetTabState('owned')}
              title={isGarden ? 'Switch to a Season tab to edit progress' : 'Mark all active variants in this season as Owned'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-[#2D6A4F] hover:bg-[#357D5D] text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              <Check className="w-3.5 h-3.5 stroke-[2.75]" />
              Owned All
            </button>
            <button
              type="button"
              disabled={isGarden}
              onClick={() => handleSetTabState('mastered')}
              title={isGarden ? 'Switch to a Season tab to edit progress' : 'Mark all active variants in this season as Mastered'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-amber-600 hover:bg-amber-500 text-slate-950 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              <Crown className="w-3.5 h-3.5 stroke-[2.5]" />
              Master All
            </button>
            <button
              type="button"
              disabled={isGarden}
              onClick={() => handleSetTabState('none')}
              title={isGarden ? 'Switch to a Season tab to edit progress' : 'Clear all variants in this season to Missing'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold bg-[#721C24] hover:bg-[#8B242E] text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              <X className="w-3.5 h-3.5 stroke-[2.75]" />
              Clear All
            </button>
          </div>
        </div>

        {/* Dual Progress Bars */}
        <section
          aria-label="Collection Progress"
          className="rounded-xl bg-black/35 border border-[var(--border-color)] p-4 flex flex-col gap-3"
        >
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[var(--text-muted)]">
              <span>
                Owned Progress:{' '}
                <strong className="font-mono-tabular text-white">
                  {stats.owned}/{stats.total}
                </strong>
              </span>
              <span className="font-mono-tabular">
                Progress: <strong className="text-white">{stats.ownedPct}%</strong>
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[var(--accent-color)] shadow-[0_0_10px_var(--accent-color)] transition-all duration-300"
                style={{ width: `${stats.ownedPct}%` }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1.5">
                Mastered Progress:
                <Crown className="w-3.5 h-3.5 text-amber-400" />
                <strong className="font-mono-tabular text-amber-300">
                  {stats.mastered}/{stats.total}
                </strong>
              </span>
              <span className="font-mono-tabular">
                Mastery: <strong className="text-amber-300">{stats.masteredPct}%</strong>
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#D4AF37] to-[#FFD700] shadow-[0_0_10px_rgba(255,215,0,0.5)] transition-all duration-300"
                style={{ width: `${stats.masteredPct}%` }}
              />
            </div>
          </div>
        </section>

        {/* Filters Bar */}
        <div className="flex flex-wrap gap-2.5">
          <div className="relative flex-1 min-w-[210px]">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              aria-label="Search spirit, number or variant"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search spirit, #number or variant..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-black/30 border border-[var(--border-color)] text-sm text-white placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent-color)]"
            />
          </div>

          <select
            aria-label="Filter by Variant"
            value={variantFilter}
            onChange={(e) => setVariantFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-lg bg-black/30 border border-[var(--border-color)] text-sm text-white outline-none cursor-pointer"
          >
            <option value="all">All Variants</option>
            {ALL_VARIANTS_ORDER.map((vName) => (
              <option key={vName} value={vName}>
                {vName}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by Rarity"
            value={rarityFilter}
            onChange={(e) => setRarityFilter(e.target.value)}
            className="px-3.5 py-2.5 rounded-lg bg-black/30 border border-[var(--border-color)] text-sm text-white outline-none cursor-pointer"
          >
            <option value="all">All Rarities</option>
            <option value="rare">Rare</option>
            <option value="epic">Epic</option>
            <option value="legendary">Legendary</option>
            <option value="mythic">Mythic</option>
          </select>

          <select
            aria-label="Filter by Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as StatusFilter)}
            className="px-3.5 py-2.5 rounded-lg bg-black/30 border border-[var(--border-color)] text-sm text-white outline-none cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="owned">Owned</option>
            <option value="mastered">Mastered</option>
            <option value="none">Missing</option>
            <option value="not-mastered">Not Mastered</option>
          </select>
        </div>

        {/* Main Content Viewport */}
        <main
          ref={captureRef}
          className="rounded-xl bg-black/25 border border-[var(--border-color)] p-4 sm:p-5 overflow-x-auto"
        >
          <div
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: 'top left',
              width: zoom !== 1 ? `${100 / zoom}%` : '100%',
            }}
          >
            {currentTab === 'Garden' ? (
              <SpriteGarden
                spirits={activeSpirits}
                progress={progress}
                searchQuery={searchQuery}
                variantFilter={variantFilter}
                rarityFilter={rarityFilter}
                statusFilter={effectiveStatusFilter}
                onOpenModal={(spirit, variantName) =>
                  setModalSelection({ spirit, variantName })
                }
                onResetFilters={handleResetFilters}
              />
            ) : activeHorizontalVariant ? (
              <HorizontalVariantView
                variantName={activeHorizontalVariant}
                spirits={activeSpirits}
                progress={progress}
                searchQuery={searchQuery}
                rarityFilter={rarityFilter}
                statusFilter={effectiveStatusFilter}
                onToggleVariant={handleToggleVariant}
                onClearVariantFilter={() => {
                  setVariantFilter('all');
                  setSearchQuery('');
                }}
              />
            ) : (
              <MatrixTable
                season={currentTab}
                spirits={activeSpirits}
                progress={progress}
                searchQuery={searchQuery}
                rarityFilter={rarityFilter}
                statusFilter={effectiveStatusFilter}
                onToggleVariant={handleToggleVariant}
                onSetSpiritState={handleSetSpiritState}
                onSelectHeaderVariant={(vName) =>
                  setVariantFilter((prev) => (prev === vName ? 'all' : vName))
                }
                onResetFilters={handleResetFilters}
              />
            )}
          </div>
        </main>
      </div>

      {/* Garden Detail Modal (Fortnite current UI style) */}
      <SpiritModal
        spirit={modalSelection?.spirit ?? null}
        variantName={modalSelection?.variantName ?? null}
        collectionState={
          modalSelection
            ? getSpiritState(
                progress,
                modalSelection.spirit.id,
                modalSelection.variantName,
              )
            : 'none'
        }
        onClose={() => setModalSelection(null)}
      />

      {/* Discord Text Generator Modal */}
      <DiscordTextModal
        isOpen={discordModalOpen}
        season={currentTab === 'Garden' ? lastSeasonTab : currentTab}
        progress={progress}
        onClose={() => setDiscordModalOpen(false)}
      />
    </div>
  );
}

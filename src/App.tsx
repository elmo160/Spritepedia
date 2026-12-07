import { useEffect, useMemo, useState } from 'react';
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
import { SpriteDeck } from './components/SpriteDeck';
import { SpiritModal } from './components/SpiritModal';
import { DiscordTextModal } from './components/DiscordTextModal';
import { CaptureModal, type CaptureScope } from './components/CaptureModal';

const STORAGE_KEYS = {
  progress: 'fortnite_spirits_progress',
  tab: 'fortnite_spirits_tab',
  zoom: 'fortnite_spirits_zoom',
  seasonFilter: 'fortnite_spirits_season_filter',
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
  return Math.min(Math.max(0.7, Math.round(parsed * 10) / 10), 1.4);
}

function readInitialSeasonFilter(): 'all' | SeasonKey {
  const raw = localStorage.getItem(STORAGE_KEYS.seasonFilter);
  if (raw === 'CH7S3' || raw === 'CH7S4' || raw === 'CH7S5' || raw === 'IS1') {
    return raw;
  }
  return 'all';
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
  if (
    raw === 'owned' ||
    raw === 'none' ||
    raw === 'mastered' ||
    raw === 'not-mastered' ||
    raw === 'custom'
  ) {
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
  const [seasonFilter, setSeasonFilter] = useState<'all' | SeasonKey>(readInitialSeasonFilter);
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

  const [captureModalOpen, setCaptureModalOpen] = useState(false);
  const [discordModalOpen, setDiscordModalOpen] = useState(false);
  const [modalSelection, setModalSelection] = useState<{
    spirit: Spirit;
    variantName: string;
  } | null>(null);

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
    localStorage.setItem(STORAGE_KEYS.seasonFilter, seasonFilter);
  }, [seasonFilter]);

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

  useEffect(() => {
    const themeClass = `theme-${currentTab.toLowerCase()}`;
    document.body.className = themeClass;
  }, [currentTab]);

  const activeSpirits = useMemo(() => getSpiritsForTab(currentTab), [currentTab]);

  const progressSpirits = useMemo(() => {
    if (currentTab === 'Garden' && seasonFilter !== 'all') {
      return activeSpirits.filter((s) => s.season === seasonFilter);
    }
    return activeSpirits;
  }, [activeSpirits, currentTab, seasonFilter]);

  const stats = useMemo(
    () => calculateProgress(progressSpirits, progress),
    [progressSpirits, progress],
  );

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

  const handleSeasonFilterChange = (val: 'all' | SeasonKey) => {
    if (currentTab === 'Garden') {
      setSeasonFilter(val);
    } else if (val === 'all') {
      setSeasonFilter('all');
      setCurrentTab('Garden');
    } else {
      setSeasonFilter(val);
      setLastSeasonTab(val);
      setCurrentTab(val);
    }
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
    setSeasonFilter('all');
    setVariantFilter('all');
    setRarityFilter('all');
    setStatusFilter('all');
  };

  const themeClass = `theme-${currentTab.toLowerCase()}`;
  const isDeck = currentTab === 'Garden';

  return (
    <div className={`${themeClass} min-h-screen w-full px-2.5 py-4 sm:px-6 sm:py-7 flex justify-center transition-colors duration-300`}>
      <div className="w-full max-w-[1680px] rounded-2xl bg-[var(--panel-bg)] border border-[var(--border-color)] shadow-[0_18px_45px_rgba(0,0,0,0.55)] p-3.5 sm:p-7 flex flex-col gap-4 sm:gap-5">
        {/* Header */}
        <header className="flex flex-wrap items-baseline justify-between gap-2 sm:gap-3">
          <h1 className="font-display font-black text-2xl sm:text-4xl tracking-tight text-white drop-shadow-[0_2px_12px_var(--accent-glow)]">
            Spritepedia
          </h1>
          <span className="text-xs font-semibold text-[var(--text-muted)]">
            {TABS.find((t) => t.key === currentTab)?.fullTitle}
          </span>
        </header>

        {/* Season & Sprite Deck Tabs */}
        <nav aria-label="Seasons and Sprite Deck" className="flex flex-wrap gap-2">
          {TABS.map((tab) => {
            const isActive = currentTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                title={tab.fullTitle}
                onClick={() => handleSwitchTab(tab.key)}
                className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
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
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {/* Take Capture (opens Discord Image Capture Studio with Custom/All/Missing/Copy) */}
          <button
            type="button"
            onClick={() => setCaptureModalOpen(true)}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-bold bg-[var(--accent-color)] text-white shadow-[0_2px_10px_var(--accent-glow)] hover:opacity-90 transition-opacity cursor-pointer whitespace-nowrap"
          >
            <Camera className="w-4 h-4" />
            Take Capture
          </button>

          {/* Discord Text Export Button */}
          <button
            type="button"
            onClick={() => setDiscordModalOpen(true)}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-bold bg-[#5865F2] hover:bg-[#4752C4] text-white shadow-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            <FileText className="w-4 h-4" />
            Discord Text
          </button>

          {/* Safe Zoom Controls (70% - 140% using CSS layout zoom) */}
          <div className="flex items-center gap-1 bg-black/35 border border-[var(--border-color)] px-2 py-1 rounded-lg">
            <button
              type="button"
              aria-label="Zoom Out"
              onClick={() => setZoom((z) => Math.max(0.7, Math.round((z - 0.1) * 10) / 10))}
              className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono-tabular text-xs font-extrabold text-white min-w-[42px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              aria-label="Zoom In"
              onClick={() => setZoom((z) => Math.min(1.4, Math.round((z + 0.1) * 10) / 10))}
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

          {/* Bulk Season Actions */}
          <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
            <button
              type="button"
              disabled={isDeck}
              onClick={() => handleSetTabState('owned')}
              title={isDeck ? 'Switch to a Season tab to edit progress' : 'Mark all active variants in this season as Owned'}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-[#2D6A4F] hover:bg-[#357D5D] text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              <Check className="w-3.5 h-3.5 stroke-[2.75]" />
              Owned All
            </button>
            <button
              type="button"
              disabled={isDeck}
              onClick={() => handleSetTabState('mastered')}
              title={isDeck ? 'Switch to a Season tab to edit progress' : 'Mark all active variants in this season as Mastered'}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-amber-600 hover:bg-amber-500 text-slate-950 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              <Crown className="w-3.5 h-3.5 stroke-[2.5]" />
              Master All
            </button>
            <button
              type="button"
              disabled={isDeck}
              onClick={() => handleSetTabState('none')}
              title={isDeck ? 'Switch to a Season tab to edit progress' : 'Clear all variants in this season to Missing'}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold bg-[#721C24] hover:bg-[#8B242E] text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              <X className="w-3.5 h-3.5 stroke-[2.75]" />
              Clear All
            </button>
          </div>
        </div>

        {/* Dual Progress Bars */}
        <section
          aria-label="Collection Progress"
          className="rounded-xl bg-black/35 border border-[var(--border-color)] p-3.5 sm:p-4 flex flex-col gap-3"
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

        {/* Filters Bar (includes Season Filter) */}
        <div className="flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[200px] w-full sm:w-auto">
            <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              aria-label="Search spirit, number or variant"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search spirit, #number or variant..."
              className="w-full pl-10 pr-4 py-2 sm:py-2.5 rounded-lg bg-black/30 border border-[var(--border-color)] text-sm text-white placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent-color)]"
            />
          </div>

          <select
            aria-label="Filter by Season"
            value={isDeck ? seasonFilter : currentTab}
            onChange={(e) => handleSeasonFilterChange(e.target.value as 'all' | SeasonKey)}
            className="flex-1 sm:flex-none px-3 py-2 sm:py-2.5 rounded-lg bg-black/30 border border-[var(--border-color)] text-xs sm:text-sm text-white outline-none cursor-pointer"
          >
            <option value="all">All Seasons</option>
            <option value="CH7S3">CH7 S3</option>
            <option value="CH7S4">CH7 S4</option>
            <option value="CH7S5">CH7 S5</option>
            <option value="IS1">∞ S1</option>
          </select>

          <select
            aria-label="Filter by Variant"
            value={variantFilter}
            onChange={(e) => setVariantFilter(e.target.value)}
            className="flex-1 sm:flex-none px-3 py-2 sm:py-2.5 rounded-lg bg-black/30 border border-[var(--border-color)] text-xs sm:text-sm text-white outline-none cursor-pointer"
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
            className="flex-1 sm:flex-none px-3 py-2 sm:py-2.5 rounded-lg bg-black/30 border border-[var(--border-color)] text-xs sm:text-sm text-white outline-none cursor-pointer"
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
            className="flex-1 sm:flex-none px-3 py-2 sm:py-2.5 rounded-lg bg-black/30 border border-[var(--border-color)] text-xs sm:text-sm text-white outline-none cursor-pointer"
          >
            <option value="all">All Statuses</option>
            <option value="owned">Owned</option>
            <option value="mastered">Mastered</option>
            <option value="none">Missing</option>
            <option value="not-mastered">Not Mastered</option>
          </select>
        </div>

        {/* Main Content Viewport */}
        <main className="rounded-xl bg-black/25 border border-[var(--border-color)] p-3 sm:p-5 overflow-x-auto">
          <div style={{ zoom }}>
            {currentTab === 'Garden' ? (
              <SpriteDeck
                spirits={activeSpirits}
                progress={progress}
                searchQuery={searchQuery}
                seasonFilter={seasonFilter}
                variantFilter={variantFilter}
                rarityFilter={rarityFilter}
                statusFilter={statusFilter}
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
                statusFilter={statusFilter}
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
                statusFilter={statusFilter}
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

      {/* Sprite Deck Detail Modal */}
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

      {/* Discord Image Capture Modal */}
      <CaptureModal
        isOpen={captureModalOpen}
        currentTab={currentTab}
        spirits={activeSpirits}
        progress={progress}
        initialScope={captureScope}
        seasonFilter={seasonFilter}
        variantFilter={variantFilter}
        rarityFilter={rarityFilter}
        onChangeScope={setCaptureScope}
        onClose={() => setCaptureModalOpen(false)}
      />
    </div>
  );
}

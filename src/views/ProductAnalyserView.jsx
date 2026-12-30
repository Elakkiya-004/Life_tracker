import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  HeartPulse,
  FlaskConical,
  Sparkles,
  Upload,
  Image as ImageIcon,
  X,
  Trophy,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Plus,
  Trash2,
  Key,
  Bot,
  Send,
  BookOpen,
  Search,
  Loader2,
  History,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  HARMFUL_CHEMICAL_DATABASE,
  PRODUCT_CATEGORIES,
  RISK_TIERS,
} from '../services/cosmeticRiskData';
import {
  analyzeProductWithAI,
  compareProductsAndPickBest,
  askProductAssistant,
  getActiveAiProvider,
  getGeminiApiKey,
  saveGeminiApiKey,
  getOpenAiApiKey,
  saveOpenAiApiKey,
} from '../services/productAnalyserService';

const SCAN_HISTORY_KEY = 'life_tracker_product_analyser_history';

const createEmptyProduct = (idx = 1) => ({
  id: `prod-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
  name: `Product ${idx}`,
  category: 'serum',
  ingredientsText: '',
  imageBase64: null,
  imageName: '',
});

export const ProductAnalyserView = () => {
  const { setActiveTab } = useApp();

  // Mode: 'single' | 'compare' | 'reference'
  const [mode, setMode] = useState('single');

  // AI Setup State
  const [showAiSetup, setShowAiSetup] = useState(false);
  const [geminiKeyInput, setGeminiKeyInput] = useState(() => getGeminiApiKey());
  const [openAiKeyInput, setOpenAiKeyInput] = useState(() => getOpenAiApiKey());
  const [activeProvider, setActiveProvider] = useState(() => getActiveAiProvider());
  const [keySavedMsg, setKeySavedMsg] = useState('');

  // Single Product State
  const [singleProduct, setSingleProduct] = useState(() => createEmptyProduct(1));
  const [singleResult, setSingleResult] = useState(null);

  // Compare Products State
  const [compareProducts, setCompareProducts] = useState(() => [
    { ...createEmptyProduct(1), name: 'Product A' },
    { ...createEmptyProduct(2), name: 'Product B' },
  ]);
  const [compareResult, setCompareResult] = useState(null);

  // Loading & Error
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Reference Search
  const [refSearch, setRefSearch] = useState('');
  const [refTierFilter, setRefTierFilter] = useState('all');

  // AI Assistant Chat
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      role: 'assistant',
      text: 'Hi! I am your Cosmetic Toxicology AI Assistant. Paste an ingredient list or upload a product photo above—I will check it against your 2 Reference PDFs and tell you which product is safest & best!',
    },
  ]);

  // History
  const [scanHistory, setScanHistory] = useState(() => {
    try {
      const saved = localStorage.getItem(SCAN_HISTORY_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(SCAN_HISTORY_KEY, JSON.stringify(scanHistory.slice(0, 15)));
    } catch {}
  }, [scanHistory]);

  const handleSaveAiKeys = () => {
    saveGeminiApiKey(geminiKeyInput);
    saveOpenAiApiKey(openAiKeyInput);
    setActiveProvider(getActiveAiProvider());
    setKeySavedMsg('AI settings saved!');
    setTimeout(() => setKeySavedMsg(''), 3000);
  };

  const readFileAsDataUrl = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const handleSingleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    setSingleProduct((prev) => ({ ...prev, imageBase64: dataUrl, imageName: file.name }));
  };

  const handleCompareImageUpload = async (prodId, e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataUrl(file);
    setCompareProducts((prev) =>
      prev.map((p) => (p.id === prodId ? { ...p, imageBase64: dataUrl, imageName: file.name } : p))
    );
  };

  const handleRunSingleAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const res = await analyzeProductWithAI({
        productName: singleProduct.name,
        category: singleProduct.category,
        ingredientsText: singleProduct.ingredientsText,
        imageBase64: singleProduct.imageBase64,
      });
      setSingleResult(res);
      if (res.status !== 'needs_input') {
        setScanHistory((prev) => [
          {
            id: `scan-${Date.now()}`,
            timestamp: new Date().toISOString(),
            productName: res.productName,
            category: res.category,
            safetyScore: res.safetyScore,
            grade: res.grade,
            verdictLabel: res.verdictLabel,
            flaggedCount: res.flaggedChemicals?.length || 0,
            result: res,
          },
          ...prev.slice(0, 14),
        ]);
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRunCompare = async () => {
    setIsAnalyzing(true);
    try {
      const res = await compareProductsAndPickBest(compareProducts);
      setCompareResult(res);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const loadSampleSingle = () => {
    setSingleProduct({
      ...singleProduct,
      name: 'Sample Daily Facewash',
      category: 'facewash',
      ingredientsText:
        'Aqua, Sodium Laureth Sulfate, Cocamidopropyl Betaine, Glycerin, DMDM Hydantoin, Parfum, Methylparaben, Limonene, CI 42090',
    });
  };

  const loadSampleCompare = () => {
    setCompareProducts([
      {
        id: 'sample-a',
        name: 'Product A (Conventional Cleanser)',
        category: 'facewash',
        ingredientsText:
          'Aqua, Sodium Laureth Sulfate, Cocamide DEA, DMDM Hydantoin, Parfum, Propylparaben, Triclosan, FD&C Blue 1',
        imageBase64: null,
        imageName: '',
      },
      {
        id: 'sample-b',
        name: 'Product B (Gentle Clean Cleanser)',
        category: 'facewash',
        ingredientsText:
          'Aqua, Coco-Glucoside, Glycerin, Niacinamide, Panthenol, Avena Sativa (Oatmeal) Kernel Flour, Sodium Hyaluronate, Tocopherol',
        imageBase64: null,
        imageName: '',
      },
    ]);
  };

  const handleSendChat = async (customQ = null) => {
    const q = (customQ || chatInput).trim();
    if (!q || isChatLoading) return;
    if (!customQ) setChatInput('');

    setChatMessages((prev) => [...prev, { role: 'user', text: q }]);
    setIsChatLoading(true);
    try {
      const reply = await askProductAssistant({
        question: q,
        currentAnalysis: mode === 'single' ? singleResult : null,
        comparisonResult: mode === 'compare' ? compareResult : null,
      });
      setChatMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const renderScoreBadgeColor = (score) => {
    if (score >= 85) return '#10b981';
    if (score >= 70) return '#34d399';
    if (score >= 50) return '#f59e0b';
    return '#ef4444';
  };

  const renderAnalysisCard = (res, rank = null) => {
    if (!res) return null;
    const scoreColor = renderScoreBadgeColor(res.safetyScore);
    const tier1 = (res.flaggedChemicals || []).filter((c) => c.tier === 1);
    const tier2 = (res.flaggedChemicals || []).filter((c) => c.tier === 2);
    const tier3 = (res.flaggedChemicals || []).filter((c) => c.tier === 3);

    return (
      <div className={`card pa-result-card ${rank === 1 ? 'pa-winner-card' : ''}`}>
        {rank === 1 && (
          <div className="pa-winner-ribbon">
            <Trophy size={14} />
            <span>#1 BEST & SAFEST CHOICE</span>
          </div>
        )}

        <div className="pa-result-top">
          <div className="pa-score-ring" style={{ borderColor: scoreColor, color: scoreColor }}>
            <span className="pa-score-num">{res.safetyScore}</span>
            <span className="pa-score-lbl">/ 100</span>
          </div>

          <div className="pa-result-meta">
            <div className="pa-result-badges">
              {rank && <span className="badge badge-info">Rank #{rank}</span>}
              <span className="badge" style={{ background: `${scoreColor}22`, color: scoreColor, border: `1px solid ${scoreColor}55` }}>
                Grade {res.grade} • {res.verdictLabel}
              </span>
              <span className="badge badge-subtle">
                {res.isLocalFallback ? '📄 Local PDF Engine' : `✨ AI (${res.aiProvider?.toUpperCase()})`}
              </span>
            </div>
            <h3 className="pa-result-title">{res.productName}</h3>
            <p className="pa-result-summary">{res.summary}</p>
          </div>
        </div>

        {res.apiError && (
          <div className="pa-notice-box warning">
            <AlertTriangle size={15} />
            <span>AI Notice: {res.apiError} — Analyzed using Local PDF Engine instead.</span>
          </div>
        )}

        {/* Tier Breakdown Counts */}
        {res.status !== 'needs_input' && (
          <div className="pa-tier-summary-row">
            <div className="pa-tier-chip t1">
              <strong>{tier1.length}</strong> Tier 1 (High Risk)
            </div>
            <div className="pa-tier-chip t2">
              <strong>{tier2.length}</strong> Tier 2 (Moderate)
            </div>
            <div className="pa-tier-chip t3">
              <strong>{tier3.length}</strong> Tier 3 (Irritants)
            </div>
            <div className="pa-tier-chip safe">
              <strong>{res.safeIngredients?.length || 0}</strong> Clean Actives
            </div>
          </div>
        )}

        {/* Flagged Chemicals List */}
        {res.flaggedChemicals && res.flaggedChemicals.length > 0 && (
          <div className="pa-section-block">
            <h4 className="pa-block-heading">
              <ShieldAlert size={16} className="text-danger" />
              <span>Harmful / Flagged Ingredients (Matched to PDFs)</span>
            </h4>
            <div className="pa-flagged-list">
              {res.flaggedChemicals.map((chem, idx) => {
                const tMeta = RISK_TIERS[chem.tier] || RISK_TIERS[3];
                return (
                  <div
                    key={idx}
                    className="pa-flagged-item"
                    style={{ borderLeftColor: tMeta.color, background: tMeta.bg }}
                  >
                    <div className="pa-fi-head">
                      <span className="pa-fi-name">{chem.name}</span>
                      <span className="pa-fi-tier" style={{ color: tMeta.color, borderColor: tMeta.border }}>
                        {chem.tierLabel || tMeta.label}
                      </span>
                    </div>
                    {chem.matchedIngredients?.length > 0 && (
                      <div className="pa-fi-matched">
                        Found on label: <code>{chem.matchedIngredients.join(', ')}</code>
                      </div>
                    )}
                    <p className="pa-fi-risk">
                      <strong>Health Risk:</strong> {chem.healthRisks}
                    </p>
                    {chem.saferAlternative && (
                      <p className="pa-fi-alt">
                        <strong>Safer Choice:</strong> {chem.saferAlternative}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Hidden / Exposure Risks */}
        {res.hiddenRisks && res.hiddenRisks.length > 0 && (
          <div className="pa-section-block">
            <h4 className="pa-block-heading">
              <AlertTriangle size={16} className="text-warning" />
              <span>Hidden Impurity & Exposure Route Warnings</span>
            </h4>
            <ul className="pa-bullets">
              {res.hiddenRisks.map((hr, i) => (
                <li key={i}>{hr}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Safe Ingredients */}
        {res.safeIngredients && res.safeIngredients.length > 0 && (
          <div className="pa-section-block">
            <h4 className="pa-block-heading">
              <CheckCircle2 size={16} className="text-success" />
              <span>Safe / Beneficial Ingredients Spotted</span>
            </h4>
            <div className="pa-safe-pills">
              {res.safeIngredients.map((s, i) => (
                <span key={i} className="badge badge-success">
                  ✓ {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Recommendations */}
        {res.recommendations && res.recommendations.length > 0 && (
          <div className="pa-section-block">
            <h4 className="pa-block-heading">
              <Sparkles size={16} className="text-primary" />
              <span>PDF-Backed Recommendations</span>
            </h4>
            <ul className="pa-bullets">
              {res.recommendations.map((rec, i) => (
                <li key={i}>{rec}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  };

  const filteredRefChemicals = HARMFUL_CHEMICAL_DATABASE.filter((c) => {
    const matchesTier = refTierFilter === 'all' || String(c.tier) === refTierFilter;
    const q = refSearch.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.aliases.some((a) => a.toLowerCase().includes(q)) ||
      c.healthRisks.toLowerCase().includes(q);
    return matchesTier && matchesSearch;
  });

  return (
    <div className="product-analyser-view page-container">
      {/* Top Header / Breadcrumbs */}
      <div className="exercise-page-header card">
        <div className="exercise-header-nav-row">
          <button
            type="button"
            className="btn btn-secondary btn-sm btn-back-protocol"
            onClick={() => setActiveTab('protocol')}
          >
            <ArrowLeft size={16} />
            <span>Back to Health Protocol</span>
          </button>

          <div className="exercise-header-breadcrumbs">
            <button
              type="button"
              className="breadcrumb-link"
              onClick={() => setActiveTab('protocol')}
            >
              <HeartPulse size={14} className="text-emerald" />
              <span>Health Protocol</span>
            </button>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-curr">Product Analyser</span>
          </div>

          <div className="exercise-header-actions">
            <button
              type="button"
              className={`btn btn-sm ${activeProvider.provider === 'local' ? 'btn-secondary' : 'btn-success'}`}
              onClick={() => setShowAiSetup(!showAiSetup)}
            >
              <Key size={14} />
              <span>
                {activeProvider.provider === 'local'
                  ? 'AI Setup (Add Key for Image Scan)'
                  : `AI Active: ${activeProvider.provider.toUpperCase()}`}
              </span>
            </button>
          </div>
        </div>

        <div className="exercise-header-title-box">
          <div className="exercise-header-icon-bubble">
            <FlaskConical size={28} className="text-emerald" />
          </div>
          <div>
            <div className="soup-section-tag-row">
              <span className="badge badge-primary">🧪 COSMETIC TOXICOLOGY AI</span>
              <span className="badge badge-success">📄 2 REFERENCE PDFs BUILT-IN</span>
              <span className="badge badge-warning">📸 IMAGE + INCI TEXT</span>
              <span className="badge badge-info">🏆 COMPARE & PICK BEST</span>
            </div>
            <h1 className="exercise-page-title">Product & Ingredient Analyser</h1>
            <p className="exercise-page-subtitle">
              Upload a product label photo or paste its ingredient list. Cross-references every chemical against your{' '}
              <strong>Harmful Chemicals & Cosmetic Risk Analysis PDFs</strong> (Tier 1–3 toxins, heavy metals, PFAS,
              hidden fragrance phthalates & 1,4-dioxane) and tells you which product is safest and best.
            </p>
          </div>
        </div>

        {/* Collapsible AI API Key Setup */}
        {showAiSetup && (
          <div className="pa-ai-setup-drawer">
            <div className="pa-ai-setup-header">
              <div>
                <h4>🤖 AI Vision Setup (Optional for Text, Required for Photo Reading)</h4>
                <p>
                  Pasting ingredient lists works <strong>100% offline & free</strong> with the built-in PDF Engine. To
                  scan ingredients directly from <strong>product photos</strong> and unlock conversational AI, add a free{' '}
                  <strong>Google Gemini API key</strong> (recommended) or an <strong>OpenAI API key</strong>. Keys stay
                  privately in your browser&apos;s localStorage.
                </p>
              </div>
              {keySavedMsg && <span className="badge badge-success">{keySavedMsg}</span>}
            </div>

            <div className="pa-ai-key-grid">
              <div className="pa-key-field">
                <label>Google Gemini API Key (Free tier via aistudio.google.com)</label>
                <input
                  type="password"
                  className="calc-input"
                  placeholder="AIzaSy..."
                  value={geminiKeyInput}
                  onChange={(e) => setGeminiKeyInput(e.target.value)}
                />
              </div>
              <div className="pa-key-field">
                <label>OpenAI API Key (Optional GPT-4o-mini Vision)</label>
                <input
                  type="password"
                  className="calc-input"
                  placeholder="sk-..."
                  value={openAiKeyInput}
                  onChange={(e) => setOpenAiKeyInput(e.target.value)}
                />
              </div>
            </div>

            <div className="pa-ai-setup-actions">
              <button type="button" className="btn btn-primary btn-sm" onClick={handleSaveAiKeys}>
                <CheckCircle2 size={14} />
                <span>Save AI Keys</span>
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowAiSetup(false)}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Mode Switcher Tabs */}
      <div className="pa-mode-tabs">
        <button
          type="button"
          className={`pa-mode-btn ${mode === 'single' ? 'active' : ''}`}
          onClick={() => setMode('single')}
        >
          <FlaskConical size={16} />
          <span>Single Product Check</span>
        </button>
        <button
          type="button"
          className={`pa-mode-btn ${mode === 'compare' ? 'active' : ''}`}
          onClick={() => setMode('compare')}
        >
          <Trophy size={16} />
          <span>Compare Products (Which is Best?)</span>
        </button>
        <button
          type="button"
          className={`pa-mode-btn ${mode === 'reference' ? 'active' : ''}`}
          onClick={() => setMode('reference')}
        >
          <BookOpen size={16} />
          <span>PDF Reference ({HARMFUL_CHEMICAL_DATABASE.length} Groups)</span>
        </button>
      </div>

      {/* ==================== SINGLE PRODUCT MODE ==================== */}
      {mode === 'single' && (
        <div className="pa-workspace-grid">
          <div className="pa-left-col">
            <div className="card pa-input-card">
              <div className="pa-card-head">
                <h3>Enter Product Details</h3>
                <button type="button" className="btn btn-secondary btn-sm" onClick={loadSampleSingle}>
                  Load Sample
                </button>
              </div>

              <div className="pa-form-row">
                <div className="pa-field">
                  <label>Product Name</label>
                  <input
                    type="text"
                    className="calc-input"
                    placeholder="e.g. Minimalist Sunscreen SPF 50"
                    value={singleProduct.name}
                    onChange={(e) => setSingleProduct({ ...singleProduct, name: e.target.value })}
                  />
                </div>
                <div className="pa-field">
                  <label>Product Category</label>
                  <select
                    className="calc-input"
                    value={singleProduct.category}
                    onChange={(e) => setSingleProduct({ ...singleProduct, category: e.target.value })}
                  >
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pa-field">
                <label>Ingredient List (INCI)</label>
                <textarea
                  className="calc-input"
                  rows={5}
                  placeholder="Paste full ingredients here (e.g. Aqua, Glycerin, Sodium Laureth Sulfate, Parfum, DMDM Hydantoin...)"
                  value={singleProduct.ingredientsText}
                  onChange={(e) => setSingleProduct({ ...singleProduct, ingredientsText: e.target.value })}
                />
              </div>

              <div className="pa-field">
                <label>Or Upload Product / Ingredient Label Photo</label>
                {!singleProduct.imageBase64 ? (
                  <label className="pa-upload-box">
                    <Upload size={20} />
                    <span>Click to upload product label image (JPG, PNG, WebP)</span>
                    <input type="file" accept="image/*" hidden onChange={handleSingleImageUpload} />
                  </label>
                ) : (
                  <div className="pa-image-preview">
                    <img src={singleProduct.imageBase64} alt="Product label" />
                    <button
                      type="button"
                      className="pa-remove-img-btn"
                      onClick={() => setSingleProduct({ ...singleProduct, imageBase64: null, imageName: '' })}
                    >
                      <X size={14} />
                    </button>
                  </div>
                )}
              </div>

              <button
                type="button"
                className="btn btn-primary w-full pa-analyze-btn"
                disabled={isAnalyzing}
                onClick={handleRunSingleAnalysis}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 size={18} className="spin" />
                    <span>Analysing against Toxicology PDFs...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={18} />
                    <span>Analyse Product with PDF</span>
                  </>
                )}
              </button>
            </div>

            {singleResult && renderAnalysisCard(singleResult)}
          </div>

          {/* Right Column: AI Assistant & Recent Scans */}
          <div className="pa-right-col">
            <div className="card pa-chat-card">
              <div className="pa-chat-header">
                <Bot size={20} className="text-primary" />
                <div>
                  <h4>AI Toxicology Assistant</h4>
                  <span>Ask about any ingredient, hidden risk, or safer swap</span>
                </div>
              </div>

              <div className="pa-chat-messages">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`pa-chat-bubble ${msg.role}`}>
                    {msg.text}
                  </div>
                ))}
                {isChatLoading && (
                  <div className="pa-chat-bubble assistant">
                    <Loader2 size={14} className="spin" /> Thinking...
                  </div>
                )}
              </div>

              <div className="pa-quick-chips">
                <button type="button" onClick={() => handleSendChat('Is this safe for daily leave-on use?')}>
                  Safe for daily use?
                </button>
                <button type="button" onClick={() => handleSendChat('What hidden chemicals should I watch for?')}>
                  Hidden risks?
                </button>
                <button type="button" onClick={() => handleSendChat('Suggest safer alternatives from the PDF')}>
                  Safer alternatives?
                </button>
              </div>

              <div className="pa-chat-input-row">
                <input
                  type="text"
                  className="calc-input"
                  placeholder="Ask AI about an ingredient..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                />
                <button type="button" className="btn btn-primary btn-sm" onClick={() => handleSendChat()}>
                  <Send size={15} />
                </button>
              </div>
            </div>

            {scanHistory.length > 0 && (
              <div className="card pa-history-card">
                <div className="pa-card-head">
                  <h4>
                    <History size={15} /> Recent Scans
                  </h4>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setScanHistory([])}>
                    Clear
                  </button>
                </div>
                <div className="pa-history-list">
                  {scanHistory.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className="pa-history-item"
                      onClick={() => setSingleResult(item.result)}
                    >
                      <div>
                        <strong>{item.productName}</strong>
                        <span>{item.verdictLabel}</span>
                      </div>
                      <span
                        className="pa-hist-score"
                        style={{ color: renderScoreBadgeColor(item.safetyScore) }}
                      >
                        {item.safetyScore}/100
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================== COMPARE PRODUCTS MODE ==================== */}
      {mode === 'compare' && (
        <div className="pa-compare-container">
          <div className="pa-compare-toolbar card">
            <div>
              <h3>Compare 2 or More Products — Find Which Is Best</h3>
              <p>
                Add the ingredient lists or label photos of products you are choosing between. We score each one against
                the PDFs and crown the safest winner.
              </p>
            </div>
            <div className="pa-compare-actions">
              <button type="button" className="btn btn-secondary btn-sm" onClick={loadSampleCompare}>
                Load Sample A vs B
              </button>
              {compareProducts.length < 4 && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() =>
                    setCompareProducts((prev) => [
                      ...prev,
                      createEmptyProduct(prev.length + 1),
                    ])
                  }
                >
                  <Plus size={14} />
                  <span>Add Product</span>
                </button>
              )}
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={isAnalyzing}
                onClick={handleRunCompare}
              >
                {isAnalyzing ? <Loader2 size={15} className="spin" /> : <Trophy size={15} />}
                <span>{isAnalyzing ? 'Comparing...' : 'Analyse & Pick Best'}</span>
              </button>
            </div>
          </div>

          <div className="pa-compare-inputs-grid">
            {compareProducts.map((prod, idx) => (
              <div key={prod.id} className="card pa-input-card">
                <div className="pa-card-head">
                  <span className="badge badge-info">Option {idx + 1}</span>
                  {compareProducts.length > 2 && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() =>
                        setCompareProducts((prev) => prev.filter((p) => p.id !== prod.id))
                      }
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>

                <div className="pa-field">
                  <label>Product Name</label>
                  <input
                    type="text"
                    className="calc-input"
                    value={prod.name}
                    onChange={(e) =>
                      setCompareProducts((prev) =>
                        prev.map((p) => (p.id === prod.id ? { ...p, name: e.target.value } : p))
                      )
                    }
                  />
                </div>

                <div className="pa-field">
                  <label>Category</label>
                  <select
                    className="calc-input"
                    value={prod.category}
                    onChange={(e) =>
                      setCompareProducts((prev) =>
                        prev.map((p) => (p.id === prod.id ? { ...p, category: e.target.value } : p))
                      )
                    }
                  >
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pa-field">
                  <label>Ingredients List</label>
                  <textarea
                    className="calc-input"
                    rows={4}
                    placeholder="Paste ingredients..."
                    value={prod.ingredientsText}
                    onChange={(e) =>
                      setCompareProducts((prev) =>
                        prev.map((p) => (p.id === prod.id ? { ...p, ingredientsText: e.target.value } : p))
                      )
                    }
                  />
                </div>

                <div className="pa-field">
                  {!prod.imageBase64 ? (
                    <label className="pa-upload-box compact">
                      <ImageIcon size={16} />
                      <span>Upload Label Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        hidden
                        onChange={(e) => handleCompareImageUpload(prod.id, e)}
                      />
                    </label>
                  ) : (
                    <div className="pa-image-preview compact">
                      <img src={prod.imageBase64} alt={prod.name} />
                      <button
                        type="button"
                        className="pa-remove-img-btn"
                        onClick={() =>
                          setCompareProducts((prev) =>
                            prev.map((p) =>
                              p.id === prod.id ? { ...p, imageBase64: null, imageName: '' } : p
                            )
                          )
                        }
                      >
                        <X size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {compareResult && (
            <div className="pa-compare-results-section">
              <div className="card pa-winner-banner">
                <Trophy size={26} className="text-amber-400 flex-shrink-0" />
                <div>
                  <h4>Comparison Verdict (Based on Reference PDFs)</h4>
                  <p>{compareResult.comparisonVerdict}</p>
                </div>
              </div>

              <div className="pa-compare-results-grid">
                {compareResult.ranked.map((res, idx) => (
                  <div key={res.inputId || idx}>{renderAnalysisCard(res, idx + 1)}</div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== PDF REFERENCE MODE ==================== */}
      {mode === 'reference' && (
        <div className="pa-reference-section">
          <div className="card pa-ref-filter-bar">
            <div className="pa-ref-search">
              <Search size={16} />
              <input
                type="text"
                className="calc-input"
                placeholder="Search chemical, INCI name (e.g. DMDM hydantoin, PTFE, oxybenzone)..."
                value={refSearch}
                onChange={(e) => setRefSearch(e.target.value)}
              />
            </div>
            <div className="pa-ref-tier-pills">
              {['all', '1', '2', '3'].map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`btn btn-sm ${refTierFilter === t ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setRefTierFilter(t)}
                >
                  {t === 'all' ? 'All Tiers' : `Tier ${t}`}
                </button>
              ))}
            </div>
          </div>

          <div className="pa-ref-grid">
            {filteredRefChemicals.map((chem) => {
              const tMeta = RISK_TIERS[chem.tier];
              return (
                <div key={chem.id} className="card pa-ref-card" style={{ borderTop: `3px solid ${tMeta.color}` }}>
                  <div className="pa-fi-head">
                    <h4>{chem.name}</h4>
                    <span className="pa-fi-tier" style={{ color: tMeta.color, borderColor: tMeta.border }}>
                      Tier {chem.tier}
                    </span>
                  </div>
                  <div className="pa-fi-matched">
                    <strong>Watch for INCI:</strong> {chem.aliases.slice(0, 7).join(', ')}
                  </div>
                  <p className="pa-fi-risk">
                    <strong>Health Risks:</strong> {chem.healthRisks}
                  </p>
                  <p className="pa-fi-alt">
                    <strong>Safer Swap:</strong> {chem.saferAlternative}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

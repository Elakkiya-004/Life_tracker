/**
 * Cosmetic & Personal Care Toxicology Knowledge Base
 * Derived directly from:
 * 1. "Harmful Chemicals in the Cosmetic Industry" (5-page Reference)
 * 2. "Personal Care & Cosmetics Ingredient Risk Analysis" (8-page Reference)
 */

export const RISK_TIERS = {
  1: {
    tier: 1,
    label: 'Tier 1: High Concern',
    subtitle: 'Severe & Chronic Health Risks (Cancer, Heavy Metals, Reproductive Harm)',
    color: '#ef4444',
    bg: 'rgba(239, 68, 68, 0.14)',
    border: 'rgba(239, 68, 68, 0.4)',
    penalty: 28,
  },
  2: {
    tier: 2,
    label: 'Tier 2: Moderate Concern',
    subtitle: 'Endocrine Disruption, Organ & Environmental Risks',
    color: '#f59e0b',
    bg: 'rgba(245, 158, 11, 0.14)',
    border: 'rgba(245, 158, 11, 0.4)',
    penalty: 16,
  },
  3: {
    tier: 3,
    label: 'Tier 3: Low to Situational Concern',
    subtitle: 'Irritants, Allergens & Purity/Contamination Risks',
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.4)',
    penalty: 8,
  },
};

export const HARMFUL_CHEMICAL_DATABASE = [
  // ================= TIER 1: HIGH CONCERN =================
  {
    id: 'formaldehyde_releasers',
    name: 'Formaldehyde & Releasers',
    tier: 1,
    aliases: [
      'formaldehyde', 'dmdm hydantoin', 'imidazolidinyl urea', 'diazolidinyl urea',
      'quaternium-15', 'quaternium 15', 'bronopol', '2-bromo-2-nitropropane-1,3-diol',
      'tosylamide/formaldehyde resin', 'methylene glycol', 'glyoxal'
    ],
    healthRisks: 'Known human carcinogen (nasopharyngeal cancer, leukemia); potent respiratory, eye, and skin sensitizer.',
    functionInCosmetics: 'Preservative; keratin hair-smoothing agent; nail hardener.',
    saferAlternative: 'Look for phenoxyethanol-free, paraben-free natural preservation (e.g., potassium sorbate, sodium benzoate, radish root ferment).',
  },
  {
    id: 'heavy_metals',
    name: 'Heavy Metals (Lead, Mercury, Arsenic, Cadmium, Chromium)',
    tier: 1,
    aliases: [
      'lead acetate', 'lead sulfide', 'galena', 'thimerosal', 'ammoniated mercury',
      'mercury', 'calomel', 'mercuric', 'arsenic', 'cadmium', 'chromium oxide',
      'hexavalent chromium', 'lead', 'kohl', 'surma'
    ],
    healthRisks: 'Neurotoxicity (cognitive decline, nerve damage), kidney damage (nephrotoxicity), reproductive/fetal harm, and carcinogenicity; accumulates in body tissues.',
    functionInCosmetics: 'Colorants, illicit skin-lightening agents, traditional kajal/kohl, or trace mineral contaminants.',
    saferAlternative: 'Use certified lead-free, ophthalmologist-tested products and brands that publish third-party heavy-metal testing.',
  },
  {
    id: 'pfas',
    name: 'PFAS ("Forever Chemicals")',
    tier: 1,
    aliases: [
      'ptfe', 'polytetrafluoroethylene', 'perfluorononyl dimethicone',
      'perfluorodecalin', 'c9-15 fluoroalcohol phosphate', 'perfluorooctyl triethoxysilane',
      'polyperfluoromethylisopropyl ether', 'perfluoro', 'fluoroalcohol', 'trifluoro'
    ],
    regexPatterns: ['\\bperfluoro[a-z0-9\\s-]*', '\\bfluoro[a-z0-9\\s-]*'],
    healthRisks: 'Bioaccumulative; linked to immune suppression, thyroid disease, liver damage, kidney/testicular cancer, and low birth weight.',
    functionInCosmetics: 'Waterproofing, transfer-proof matte hold, long-wear durability, smooth slip.',
    saferAlternative: 'Avoid "waterproof" or "transfer-proof" daily formulas; choose plant-wax or silicone-free breathable finishes.',
  },
  {
    id: 'hydroquinone',
    name: 'Hydroquinone',
    tier: 1,
    aliases: ['hydroquinone', '1,4-benzenediol', '1,4 benzenediol', 'quinol'],
    healthRisks: 'Linked to ochronosis (permanent blue-black skin discoloration), potential carcinogenicity, and organ toxicity.',
    functionInCosmetics: 'Skin bleaching and hyperpigmentation treatment.',
    saferAlternative: 'Choose safer brightening actives such as niacinamide, azelaic acid, vitamin C, or licorice root extract.',
  },
  {
    id: 'coal_tar_dyes',
    name: 'Coal Tar Dyes & Carbon Black',
    tier: 1,
    aliases: [
      'p-phenylenediamine', 'ppd', 'phenylenediamine', 'aminophenol', 'coal tar',
      'carbon black', 'd&c black no. 2', 'd&c black 2', 'ci 77266', '77266'
    ],
    healthRisks: 'Potential human carcinogens (carbon black is IARC Group 2B); often contaminated with heavy metals and PAHs; severe allergic contact dermatitis.',
    functionInCosmetics: 'Permanent hair dyes, dark eyeliners/mascaras/kajal, synthetic pigments.',
    saferAlternative: 'Prefer iron-oxide pigments from heavy-metal-tested brands or henna/indigo-based hair colorants.',
  },
  {
    id: 'toluene',
    name: 'Toluene',
    tier: 1,
    aliases: ['toluene', 'methylbenzene', 'phenylmethane'],
    healthRisks: 'Central nervous system toxicity, developmental and reproductive harm, respiratory irritation from vapors.',
    functionInCosmetics: 'Solvent for smooth nail polish application.',
    saferAlternative: 'Strictly choose "7-Free" to "10-Free" (or "12-Free") nail polishes.',
  },
  {
    id: 'dbp',
    name: 'Dibutyl Phthalate (DBP)',
    tier: 1,
    aliases: ['dibutyl phthalate', 'di-n-butyl phthalate', 'dbp'],
    healthRisks: 'Potent endocrine disruptor; linked to reproductive toxicity, birth defects, and hormonal disruption.',
    functionInCosmetics: 'Plasticizer to prevent nail polish chipping.',
    saferAlternative: 'Choose "3-Free" to "10-Free" nail polishes explicitly excluding DBP.',
  },
  {
    id: 'one_four_dioxane',
    name: '1,4-Dioxane (Ethoxylation Byproduct)',
    tier: 1,
    aliases: ['1,4-dioxane', '1,4 dioxane', 'dioxane'],
    healthRisks: 'Probable human carcinogen (IARC Group 2B); liver and kidney toxicity; readily penetrates the skin.',
    functionInCosmetics: 'Unlisted unintentional byproduct of ethoxylation processing (associated with SLES, PEG, Laureth, Ceteareth, Steareth, Polysorbate).',
    saferAlternative: 'Choose sulfate-free, PEG-free formulas using gentle plant surfactants like coco-glucoside or decyl glucoside.',
  },
  {
    id: 'talc',
    name: 'Talc (Asbestos Contamination Risk)',
    tier: 1,
    aliases: ['talc', 'talcum', 'magnesium silicate'],
    healthRisks: 'Asbestos-contaminated talc causes mesothelioma and lung cancer when inhaled; concerns regarding ovarian cancer from perineal use.',
    functionInCosmetics: 'Absorbent, anti-caking agent, silky texture in powders/eyeshadows/foundations.',
    saferAlternative: 'Choose talc-free powders (cornstarch, arrowroot, rice starch, oat flour) or certified asbestos-free brands.',
  },
  {
    id: 'benzene',
    name: 'Benzene',
    tier: 1,
    aliases: ['benzene'],
    healthRisks: 'Known human carcinogen (leukemia/blood cancers); occasional aerosol sunscreen/spray propellant contaminant.',
    functionInCosmetics: 'Unintended aerosol propellant contaminant.',
    saferAlternative: 'Use cream or lotion sunscreens instead of aerosol sprays.',
  },

  // ================= TIER 2: MODERATE CONCERN =================
  {
    id: 'parabens',
    name: 'Parabens (Long & Short Chain)',
    tier: 2,
    aliases: [
      'propylparaben', 'butylparaben', 'isobutylparaben', 'isopropylparaben',
      'methylparaben', 'ethylparaben', 'paraben'
    ],
    healthRisks: 'Weak estrogenic activity (endocrine disruption); potential links to reproductive, fertility, and developmental effects; skin sensitization.',
    functionInCosmetics: 'Broad-spectrum preservatives against mold and bacteria.',
    saferAlternative: 'Look for "paraben-free" formulas preserved with organic acids or airless pump packaging.',
  },
  {
    id: 'phthalates',
    name: 'Phthalates (DEP, DMP)',
    tier: 2,
    aliases: ['diethyl phthalate', 'dep', 'dimethyl phthalate', 'dmp', 'phthalate'],
    healthRisks: 'Endocrine disruption (anti-androgenic); linked to altered hormone levels, reproductive toxicity, and increased asthma risk.',
    functionInCosmetics: 'Scent fixative and solvent in fragrances, perfumes, deodorants, and lotions.',
    saferAlternative: 'Choose "phthalate-free" and "fragrance-free" formulas.',
  },
  {
    id: 'chemical_uv_filters',
    name: 'Chemical UV Filters',
    tier: 2,
    aliases: [
      'oxybenzone', 'benzophenone-3', 'benzophenone', 'octinoxate',
      'ethylhexyl methoxycinnamate', 'homosalate', 'octocrylene', 'avobenzone'
    ],
    healthRisks: 'Endocrine disruption (estrogenic & thyroid), photoallergic skin reactions, high systemic absorption, and coral reef toxicity. Octocrylene can degrade into benzophenone.',
    functionInCosmetics: 'Absorb UVA/UVB radiation in sunscreens and SPF lip balms.',
    saferAlternative: 'Prefer non-nano zinc oxide or titanium dioxide, or modern photostable filters (Tinosorb S/M).',
  },
  {
    id: 'triclosan',
    name: 'Triclosan & Triclocarban',
    tier: 2,
    aliases: ['triclosan', 'triclocarban'],
    healthRisks: 'Thyroid and estrogen hormone disruption, contribution to antimicrobial resistance, and aquatic toxicity.',
    functionInCosmetics: 'Antibacterial agent in soaps, deodorants, body washes, and toothpastes.',
    saferAlternative: 'Use plain, fragrance-free syndet bars or simple saponified oil soaps without antibacterial agents.',
  },
  {
    id: 'bha_bht',
    name: 'BHA & BHT',
    tier: 2,
    aliases: [
      'butylated hydroxyanisole', 'bha', 'butylated hydroxytoluene', 'bht'
    ],
    healthRisks: 'BHA is a possible human carcinogen; both are linked to endocrine disruption, liver/thyroid organ toxicity, and skin allergies.',
    functionInCosmetics: 'Synthetic antioxidants to prevent oils from going rancid (lipsticks, lotions, serums).',
    saferAlternative: 'Look for Vitamin E (tocopherol) or rosemary extract as natural antioxidants.',
  },
  {
    id: 'ethanolamines',
    name: 'Ethanolamines (DEA, TEA, MEA)',
    tier: 2,
    aliases: [
      'diethanolamine', 'dea', 'triethanolamine', 'tea',
      'monoethanolamine', 'mea', 'cocamide dea', 'cocamide mea', 'lauramide dea'
    ],
    healthRisks: 'Can react with nitrosating agents to form carcinogenic nitrosamines; skin, scalp, and eye irritation.',
    functionInCosmetics: 'Emulsifiers, foaming agents, and pH adjusters in cleansers, body washes, shampoos.',
    saferAlternative: 'Choose gentle plant-derived cleansers free of cocamide DEA/MEA.',
  },
  {
    id: 'cyclic_silicones',
    name: 'Cyclic Silicones (D4, D5)',
    tier: 2,
    aliases: [
      'cyclotetrasiloxane', 'd4', 'cyclopentasiloxane', 'd5', 'cyclomethicone'
    ],
    healthRisks: 'D4 is linked to reproductive toxicity and endocrine disruption; both D4 and D5 persist and bioaccumulate.',
    functionInCosmetics: 'Silky spreadability and quick-drying conditioning in serums, foundations, hair conditioners.',
    saferAlternative: 'Prefer plant-oil or dimethicone-free / cyclic-silicone-free formulas (squalane, jojoba esters).',
  },
  {
    id: 'resorcinol',
    name: 'Resorcinol',
    tier: 2,
    aliases: ['resorcinol', '1,3-benzenediol', '1,3 benzenediol'],
    healthRisks: 'Thyroid hormone disruption, central nervous system effects at high doses, and skin sensitization.',
    functionInCosmetics: 'Colorant coupler in hair dyes; exfoliant in acne treatments.',
    saferAlternative: 'Use resorcinol-free hair dyes or salicylic acid/azelaic acid for acne.',
  },
  {
    id: 'synthetic_fragrance',
    name: 'Synthetic Fragrance / Parfum / Musks',
    tier: 2,
    aliases: [
      'fragrance', 'parfum', 'aroma', 'galaxolide', 'tonalide',
      'lilial', 'butylphenyl methylpropional', 'synthetic musk'
    ],
    healthRisks: 'Undisclosed chemical mixtures that can hide phthalates (DEP); triggers asthma, migraines, and contact allergies; synthetic musks bioaccumulate; lilial is toxic to reproduction.',
    functionInCosmetics: 'Scenting and masking base chemical odors.',
    saferAlternative: 'Choose strictly "Fragrance-Free" (not just "unscented") or brands disclosing 100% of scent ingredients.',
  },
  {
    id: 'tphp',
    name: 'Triphenyl Phosphate (TPHP) & Nail Toxicants',
    tier: 2,
    aliases: ['triphenyl phosphate', 'tphp', 'xylene', 'ethyl tosylamide', 'camphor'],
    healthRisks: 'TPHP is an endocrine disruptor absorbed through the nail bed; xylene/camphor cause respiratory irritation from fumes.',
    functionInCosmetics: 'Nail polish plasticizer, solvent, and flexibility agent.',
    saferAlternative: 'Choose "7-Free" to "10-Free" nail polishes and apply in a well-ventilated area.',
  },

  // ================= TIER 3: LOW TO SITUATIONAL CONCERN =================
  {
    id: 'harsh_sulfates',
    name: 'Harsh Sulfates (SLS / SLES)',
    tier: 3,
    aliases: [
      'sodium lauryl sulfate', 'sls', 'sodium laureth sulfate', 'sles',
      'ammonium lauryl sulfate', 'ammonium laureth sulfate'
    ],
    healthRisks: 'Strips natural skin lipids, causing dryness, eye irritation, and eczema flare-ups; SLES carries 1,4-dioxane contamination risk.',
    functionInCosmetics: 'Surfactant and lathering/foaming agent in facewash, body wash, and shampoo.',
    saferAlternative: 'Choose sulfate-free cleansers with gentle plant surfactants like coco-glucoside, decyl glucoside, or sodium cocoyl isethionate.',
  },
  {
    id: 'pegs',
    name: 'Polyethylene Glycols (PEGs) & Ethoxylated Compounds',
    tier: 3,
    aliases: [
      'peg-40', 'peg-100', 'peg-100 stearate', 'peg-40 hydrogenated castor oil',
      'ceteareth-20', 'ceteareth', 'steareth', 'polysorbate 20', 'polysorbate 80',
      'polysorbate 60', 'polysorbate', 'laureth'
    ],
    regexPatterns: ['\\bpeg[-\\s]?\\d+\\b', '\\bceteareth[-\\s]?\\d+\\b', '\\bsteareth[-\\s]?\\d+\\b', '\\blaureth[-\\s]?\\d+\\b'],
    healthRisks: 'Low inherent toxicity, but ethoxylation can leave trace carcinogenic ethylene oxide and 1,4-dioxane; enhances dermal penetration of other chemicals.',
    functionInCosmetics: 'Thickeners, emulsifiers, solvents, and moisture carriers.',
    saferAlternative: 'Look for PEG-free natural emulsifiers (cetearyl olivate, sorbitan olivate, lecithin).',
  },
  {
    id: 'unrefined_petrolatum',
    name: 'Petrolatum / Mineral Oil (Purity Risk)',
    tier: 3,
    aliases: ['petrolatum', 'mineral oil', 'paraffinum liquidum', 'paraffin'],
    healthRisks: 'Pharmaceutical/USP-grade is safe, but poorly refined grades may contain carcinogenic polycyclic aromatic hydrocarbons (PAHs / MOSH / MOAH), especially risky in lip balms (ingestion).',
    functionInCosmetics: 'Occlusive moisturizer, lip balm base, and shine agent.',
    saferAlternative: 'Choose food-grade plant waxes/oils (beeswax, shea butter, squalane) or explicitly USP-grade petrolatum.',
  },
  {
    id: 'fragrance_allergens',
    name: 'Fragrance Allergens',
    tier: 3,
    aliases: ['limonene', 'linalool', 'citral', 'eugenol', 'geraniol', 'cinnamal', 'citronellol', 'coumarin'],
    healthRisks: 'Common triggers for allergic contact dermatitis and eczema, especially when oxidized by air exposure.',
    functionInCosmetics: 'Scent components (synthetic or from essential oils).',
    saferAlternative: 'Opt for essential-oil-free and fragrance-free products if you have sensitive or eczema-prone skin.',
  },
  {
    id: 'synthetic_dyes',
    name: 'Synthetic Food/Drug/Cosmetic Dyes',
    tier: 3,
    aliases: [
      'fd&c red 40', 'red 40', 'ci 16035', 'yellow 5', 'fd&c yellow 5', 'tartrazine', 'ci 19140',
      'blue 1', 'fd&c blue 1', 'ci 42090', 'd&c red 33', 'red 33', 'ci 17200'
    ],
    regexPatterns: ['\\b(?:fd&c|d&c)\\s+(?:red|yellow|blue|green)\\s+\\d+\\b'],
    healthRisks: 'Potential allergic reactions and skin irritation; some azo dyes raise concern over trace aromatic amine impurities.',
    functionInCosmetics: 'Visual coloring in cosmetics, body washes, lipsticks, and cleansers.',
    saferAlternative: 'Choose dye-free skincare and cleansers.',
  },
  {
    id: 'aluminum_salts',
    name: 'Aluminum Salts',
    tier: 3,
    aliases: ['aluminum chlorohydrate', 'aluminum zirconium tetrachlorohydrex gly', 'aluminum zirconium', 'aluminum chloride'],
    healthRisks: 'Local skin/axillary irritation and clogged sweat ducts; systemic absorption is low, though avoided by many consumers out of precaution.',
    functionInCosmetics: 'Antiperspirant active that blocks sweat glands.',
    saferAlternative: 'Opt for aluminum-free deodorants with magnesium hydroxide or zinc ricinoleate.',
  },
  {
    id: 'mit_cmit',
    name: 'Isothiazolinone Preservatives (MIT / CMIT)',
    tier: 3,
    aliases: ['methylisothiazolinone', 'methylchloroisothiazolinone', 'mit', 'cmit'],
    healthRisks: 'Potent triggers for allergic contact dermatitis, scalp dermatitis, and potential hair shedding; restricted in leave-on products in the EU.',
    functionInCosmetics: 'Preservative in shampoos, body washes, and cleansers.',
    saferAlternative: 'Avoid MIT/CMIT in both leave-on and rinse-off formulas.',
  },
  {
    id: 'denatured_alcohol_and_others',
    name: 'Barrier-Drying & Harsh Additives',
    tier: 3,
    aliases: [
      'alcohol denat', 'denatured alcohol', 'sd alcohol', 'propylene glycol',
      'retinyl palmitate', 'cocamidopropyl betaine', 'behentrimonium chloride',
      'cetrimonium chloride', 'tetrasodium edta', 'phenoxyethanol'
    ],
    healthRisks: 'Denatured alcohol damages skin barrier and causes dryness; propylene glycol/betaine/quats can trigger contact dermatitis; phenoxyethanol at high % can sensitize skin.',
    functionInCosmetics: 'Solvents, conditioning agents, chelating agents, or preservatives.',
    saferAlternative: 'Choose alcohol-free hydrating formulas with gentle humectants (glycerin, hyaluronic acid, panthenol).',
  },
];

export const SAFE_BENEFICIAL_INGREDIENTS = [
  'aqua', 'water', 'glycerin', 'niacinamide', 'zinc oxide', 'titanium dioxide',
  'coco-glucoside', 'decyl glucoside', 'lauryl glucoside', 'hyaluronic acid',
  'sodium hyaluronate', 'ceramide', 'panthenol', 'allantoin', 'squalane',
  'shea butter', 'butyrospermum parkii', 'beeswax', 'cera alba', 'jojoba',
  'simmondsia chinensis', 'aloe barbadensis', 'centella asiatica', 'azelaic acid',
  'tocopherol', 'vitamin e', 'ascorbic acid', 'oatmeal', 'avena sativa',
  'sodium cocoyl isethionate', 'tinosorb', 'bis-ethylhexyloxyphenol methoxyphenyl triazine'
];

export const PRODUCT_CATEGORIES = [
  { id: 'facewash', label: 'Facewash / Cleanser', exposure: 'Rinse-off (Facial skin)' },
  { id: 'serum', label: 'Face Serum / Moisturizer', exposure: 'Leave-on (High Dermal Absorption)' },
  { id: 'sunscreen', label: 'Sunscreen / UV Product', exposure: 'Leave-on (High Surface Area)' },
  { id: 'lip', label: 'Lipstick / Lip Balm', exposure: 'Direct Ingestion Risk' },
  { id: 'eye', label: 'Kajal / Eyeliner / Mascara / Eyeshadow', exposure: 'Thin Mucous Membrane & Ocular Risk' },
  { id: 'foundation', label: 'Foundation / Powder / Strobe Cream', exposure: 'Leave-on / Inhalation Risk' },
  { id: 'body_lotion', label: 'Body Lotion / Toner', exposure: 'Leave-on (Large Body Area)' },
  { id: 'body_wash', label: 'Body Wash / Soap / Scrubber', exposure: 'Rinse-off' },
  { id: 'deodorant', label: 'Deodorant / Perfume', exposure: 'Thin Underarm Skin / Inhalation' },
  { id: 'haircare', label: 'Shampoo / Conditioner / Hair Serum', exposure: 'Scalp Absorption / Inhalation' },
  { id: 'nail', label: 'Nail Polish / Remover', exposure: 'Nail Bed Absorption & Vapor Inhalation' },
];

/**
 * Concise Master Reference Text injected into AI prompts
 */
export const PDF_MASTER_PROMPT_CONTEXT = `
REFERENCE TOXICOLOGY GUIDELINES (From User's Two Reference PDFs):
1. TIER 1 HIGH CONCERN (Severe/Chronic Risks - Deduct heavily):
   - Formaldehyde & Releasers (Formaldehyde, DMDM hydantoin, Imidazolidinyl urea, Diazolidinyl urea, Quaternium-15, Bronopol) -> Carcinogen, severe sensitizer.
   - Heavy Metals (Lead acetate, Thimerosal, Mercury, Arsenic, Cadmium, Chromium, Nickel/Cobalt impurities in pigments/kajal/lipsticks/mineral makeup).
   - PFAS / "Forever Chemicals" (PTFE, Perfluorononyl dimethicone, Perfluorodecalin, any "fluoro-" or "perfluoro-" in waterproof/long-wear makeup) -> Cancer, thyroid, immune suppression.
   - Hydroquinone (1,4-benzenediol) -> Ochronosis, organ toxicity.
   - Coal Tar Dyes & Carbon Black (PPD, Aminophenol, CI 77266, D&C Black No. 2) -> Carcinogen/heavy metal risk.
   - Toluene, Dibutyl Phthalate (DBP) -> CNS & reproductive toxicity (Nail polish "Toxic Trio").
   - 1,4-Dioxane (unlisted contaminant in SLES, PEG, Ceteareth, Steareth, Polysorbate, Laureth) -> Probable carcinogen.
   - Asbestos-Contaminated Talc (Talc / Magnesium silicate unless certified asbestos-free) -> Lung/ovarian cancer risk.
   - Benzene -> Known carcinogen (aerosol contaminant).

2. TIER 2 MODERATE CONCERN (Endocrine, Organ & Environmental Risks):
   - Parabens (Methyl-, Propyl-, Butyl-, Isobutyl-, Isopropyl-, Ethylparaben) -> Endocrine disruption.
   - Phthalates (DEP, DMP, often hidden inside "Fragrance" or "Parfum") -> Hormonal/reproductive disruption.
   - Chemical UV Filters (Oxybenzone/Benzophenone-3, Octinoxate, Homosalate, Octocrylene, Avobenzone) -> Hormone disruption, photoallergy. Prefer non-nano Zinc Oxide / Titanium Dioxide / Tinosorb S/M.
   - Triclosan / Triclocarban -> Thyroid disruption, antibiotic resistance.
   - BHA & BHT -> Possible carcinogen (BHA) & endocrine disruptor.
   - Ethanolamines (DEA, TEA, MEA, Cocamide DEA) -> Nitrosamine carcinogen risk.
   - Cyclic Silicones (Cyclotetrasiloxane D4, Cyclopentasiloxane D5, Cyclomethicone) -> Reproductive/endocrine toxicity.
   - Resorcinol, Synthetic Musks (Galaxolide, Tonalide), Lilial, Nail TPHP/Xylene/Camphor.

3. TIER 3 LOW TO SITUATIONAL CONCERN (Irritants, Allergens & Purity Risks):
   - Harsh Sulfates (SLS, SLES) -> Strips barrier, eczema; SLES has 1,4-dioxane risk. Prefer Coco-Glucoside / Decyl Glucoside.
   - PEGs (PEG-40, PEG-100, Ceteareth-20, Polysorbates) -> Trace ethylene oxide / 1,4-dioxane risk.
   - Unrefined Petrolatum / Mineral Oil -> PAH / MOSH / MOAH risk (especially dangerous in lip products if not USP-grade).
   - Fragrance Allergens (Limonene, Linalool, Citral, Eugenol, Geraniol, Cinnamal).
   - Synthetic Dyes (FD&C Red 40, Yellow 5, Blue 1, Red 33), Aluminum Salts, MIT/CMIT, Denatured Alcohol, Propylene Glycol, Retinyl Palmitate.

4. HIGH-EXPOSURE RULES:
   - Leave-on products (serums, lotions, sunscreens, deodorants), lip products (direct ingestion), and eye products (kajal/eyeliner/mascara) carry MUCH higher risk than rinse-off washes.
   - "Fragrance-Free" is strongly preferred over "Fragrance/Parfum" or "Unscented".
`;

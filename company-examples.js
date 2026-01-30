const COMPANY_EXAMPLES = {
    // 1. FSI (Financial Services)
    "FSI": {
        "PME": {
            leader: "Fintech de niche",
            average: "Cabinet de courtage local",
            observer: "Petite agence d'assurance"
        },
        "ETI": {
            leader: "Qonto, Alan",
            average: "Banque Privée Régionale",
            observer: "Mutuelle traditionnelle"
        },
        "GE": {
            leader: "AXA, BNP Paribas",
            average: "Banque de détail historique",
            observer: "Assureur institutionnel"
        },
        "default": { leader: "JPMorgan", average: "Bank", observer: "Local Branch" }
    },

    // 2. CG (Consumer Goods)
    "CG": {
        "PME": { leader: "DNVB Bio", average: "Producteur local", observer: "Artisan" },
        "ETI": { leader: "L'Occitane", average: "Marque agroalimentaire nationale", observer: "Coopérative agricole" },
        "GE": { leader: "L'Oréal, Danone", average: "Groupe FMCG", observer: "Conglomérat traditionnel" },
        "default": { leader: "P&G", average: "CPG Brand", observer: "Manufacturer" }
    },

    // 3. RETAIL
    "RETAIL": {
        "PME": { leader: "Concept Store Digitalisé", average: "Commerçant indépendant", observer: "Boutique physique seule" },
        "ETI": { leader: "Cultura, Nature & Découvertes", average: "Enseigne spécialisée", observer: "Chaîne de magasins régionale" },
        "GE": { leader: "LVMH, Carrefour", average: "Groupe de distribution", observer: "Grande surface généraliste" },
        "default": { leader: "Amazon", average: "Retailer", observer: "Shop" }
    },

    // 4. HLS (Health & Life Sciences)
    "HLS": {
        "PME": { leader: "Biotech Innovante", average: "Laboratoire d'analyses", observer: "Cabinet médical groupé" },
        "ETI": { leader: "Doctolib (Scale-up)", average: "Clinique privée", observer: "Fournisseur matériel médical" },
        "GE": { leader: "Sanofi, Pfizer", average: "Big Pharma", observer: "Hôpital Public (non-digitalisé)" },
        "default": { leader: "Novartis", average: "Pharma", observer: "Hospital" }
    },

    // 5. MANUFACTURING
    "MANUFACTURING": {
        "PME": { leader: "Atelier Impression 3D", average: "Sous-traitant mécanique", observer: "Atelier artisanal" },
        "ETI": { leader: "Exotec", average: "ETI Industrielle", observer: "Usine familiale" },
        "GE": { leader: "Schneider Electric, Airbus", average: "Constructeur automobile", observer: "Industrie lourde" },
        "default": { leader: "Siemens", average: "Factory", observer: "Workshop" }
    },

    // 6. AUTOMOTIVE
    "AUTOMOTIVE": {
        "PME": { leader: "Startup Mobilité", average: "Garage réseau", observer: "Carrosserie indépendante" },
        "ETI": { leader: "Équipementier Tier-1", average: "Groupe concessionnaire", observer: "Fournisseur pièces" },
        "GE": { leader: "Tesla, Stellantis", average: "Constructeur mondial", observer: "Constructeur traditionnel" },
        "default": { leader: "Toyota", average: "OEM", observer: "Dealer" }
    },

    // 7. ENERGY
    "ENERGY": {
        "PME": { leader: "Installateur Solaire Tech", average: "Chauffagiste", observer: "Distributeur fuel" },
        "ETI": { leader: "Producteur ENR", average: "Opérateur réseau local", observer: "Fournisseur services énergie" },
        "GE": { leader: "TotalEnergies, Engie", average: "Utility Nationale", observer: "Opérateur historique" },
        "default": { leader: "Shell", average: "Utility", observer: "Grid Op" }
    },

    // 8. TELCO
    "TELCO": {
        "PME": { leader: "FAI Fibre Local", average: "Installateur réseau", observer: "Boutique téléphonie" },
        "ETI": { leader: "Opérateur B2B (ex: Jaguar)", average: "MVNO", observer: "Centre d'appels" },
        "GE": { leader: "Orange, Free", average: "Opérateur national", observer: "Opérateur historique (Legacy)" },
        "default": { leader: "Verizon", average: "Carrier", observer: "ISP" }
    },

    // 9. MEDIA
    "MEDIA": {
        "PME": { leader: "Studio Création IA", average: "Agence pub locale", observer: "Imprimeur" },
        "ETI": { leader: "Brut, Mediawan", average: "Groupe presse régionale", observer: "Radio locale" },
        "GE": { leader: "Netflix, Publicis", average: "Groupe TV/Radio", observer: "Editeur presse papier" },
        "default": { leader: "Disney", average: "Broadcaster", observer: "Publisher" }
    },

    // 10. PUBLIC
    "PUBLIC": {
        "PME": { leader: "Mairie Digitalisée", average: "Service municipal", observer: "Petite commune" },
        "ETI": { leader: "Département Innovant", average: "Agglomération", observer: "Administration locale" },
        "GE": { leader: "France Travail (IA Lab)", average: "Ministère", observer: "Administration Centrale" },
        "default": { leader: "Estonia e-Gov", average: "Gov Agency", observer: "City Hall" }
    },

    // 11. TECH
    "TECH": {
        "PME": { leader: "Deeptech AI", average: "Agence Web", observer: "Réparateur IT" },
        "ETI": { leader: "Algolia, Datadog", average: "ESN taille moyenne", observer: "Integrateur ERP" },
        "GE": { leader: "Google, Microsoft", average: "Capgemini, Atos", observer: "Legacy Infrastructure Corp" },
        "default": { leader: "OpenAI", average: "SaaS Co", observer: "IT Support" }
    },

    // 12. TRAVEL
    "TRAVEL": {
        "PME": { leader: "Travel Planner AI", average: "Agence voyage indép.", observer: "Gîte rural" },
        "ETI": { leader: "Evaneos", average: "Groupe hôtelier", observer: "Tour Opérateur classique" },
        "GE": { leader: "Airbnb, Accor", average: "Compagnie Aérienne", observer: "Réseau agences physiques" },
        "default": { leader: "Booking.com", average: "Airline", observer: "Hotel Chain" }
    },

    // Fallback
    "GLOBAL": {
        "default": {
            leader: "Market Leader",
            average: "Industry Average",
            observer: "Late Adopter"
        }
    }
};

function getCompanyExamples(industry, size) {
    // Normalize inputs
    const indKey = (industry || "GLOBAL").toUpperCase();
    const sizeKey = (size || "GE").toUpperCase(); // Default to GE if specific size missing

    const indData = COMPANY_EXAMPLES[indKey] || COMPANY_EXAMPLES["GLOBAL"];

    // Try exact size match, or fallback to 'default', or fallback to 'GE'
    const sizeData = indData[sizeKey] || indData["default"] || indData["GE"] || COMPANY_EXAMPLES["GLOBAL"]["default"];

    return sizeData;
}

const INDUSTRY_LABELS = {
    "FSI": "Services Financiers (FSI)",
    "CG": "Biens de Consommation (CG)",
    "RETAIL": "Retail",
    "HLS": "Santé & Sciences de la Vie (HLS)",
    "MANUFACTURING": "Industrie & Manufacturing",
    "AUTOMOTIVE": "Automobile",
    "ENERGY": "Énergie & Services Publics",
    "TELCO": "Télécommunications",
    "MEDIA": "Médias & Divertissement",
    "PUBLIC": "Secteur Public",
    "TECH": "Technologie",
    "TRAVEL": "Voyages & Transport",
    "GLOBAL": "Moyenne Globale"
};

const SIZE_LABELS = {
    "PME": "PME (<250)",
    "ETI": "ETI (250-5000)",
    "GE": "GE (>5000)"
};

function getBenchmarkLabel(industry, size) {
    const ind = INDUSTRY_LABELS[(industry || "GLOBAL").toUpperCase()] || industry;
    const sz = SIZE_LABELS[(size || "GE").toUpperCase()] || size;
    return `${ind} (${sz})`;
}

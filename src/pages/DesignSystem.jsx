import { useMemo, useState, useRef, useEffect } from 'react';
import { AsciiReveal } from 'ascii-reveal';
import { REVEAL_PROPS } from '../config/reveal.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';
import { useSEO } from '../hooks/useSEO.js';
import { useTheme } from '../theme/ThemeContext.jsx';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button.jsx';
import {
  IconClose,
  IconMessagesSquare,
  IconHome,
  IconProfile,
  IconChartArea,
  IconFolderOpen,
  IconDownload,
  IconChevronDown,
  IconChevronUp,
} from '../components/icons-shell.jsx';
import {
  IconSettings,
  IconLibraryBig,
  IconBotMessageSquare,
  IconBuilding,
  IconPhone,
  IconMail,
  IconArrowLeft,
  IconCode,
  IconWandSparkles,
  IconEclipse,
} from '../components/icons.jsx';
import '../styles/pages.css';
import '../styles/shell-home.css';
import '../styles/Accessibility.css';

// System versions source of truth for the Changelog
const changelogData = [
  {
    version: '2.6.0',
    date: '2026-10-30',
    noteFr: "Intégration d'ascii-reveal pour l'animation de révélation des contenus à chaque changement d'onglet (content hidden pendant l'animation, affiché après achèvement). Optimisation du délai de chargement.",
    noteEn: "Integrated ascii-reveal for content reveal animation on every tab switch (content hidden during animation, shown after completion). Reduced loading delay.",
  },
  {
    version: '2.5.2',
    date: '2026-08-07',
    noteFr: "Renumérotation de l'historique des versions (refonte React ancrée en 2.0.0). Ajout d'une entrée indexable pour les études de cas 'Coming Soon' afin d'éviter les trous d'information pour les assistants IA, et publication de design.md et design-summary.md (Design System rendu public).",
    noteEn: "Version history renumbering (React redesign anchored at 2.0.0). Added an indexable entry for 'Coming Soon' case studies to avoid information gaps for AI assistants, and published design.md and design-summary.md (Design System made public).",
  },
  {
    version: '2.5.1',
    date: '2026-08-03',
    noteFr: "Generative Engine Optimization (GEO) : robots.txt autorisant explicitement les bots IA (GPTBot, ClaudeBot, PerplexityBot, Bytespider, Google-Extended) et enrichissement du JSON-LD Person (hasOccupation, Conversational UI). llms.txt et llms-full.txt enrichis (métriques Michelin explicites, section 'Coming soon').",
    noteEn: "Generative Engine Optimization (GEO): robots.txt explicitly allowing AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Bytespider, Google-Extended) and enriched Person JSON-LD (hasOccupation, Conversational UI). llms.txt and llms-full.txt enriched (explicit Michelin metrics, 'Coming soon' section).",
  },
  {
    version: '2.5.0',
    date: '2026-08-03',
    noteFr: "Optimisation des assets : conversion des illustrations de projet en WebP (fallback PNG préservé) avec transparence alpha conservée, réduisant le poids de transfert d'environ 6,4x. Refonte de la section Type Scale du Design System (correction du dépassement mobile, mise en page 2 colonnes sur desktop) et migration des micro-textes xxs vers xs.",
    noteEn: "Asset optimization: project artwork converted to WebP (PNG fallback preserved) with alpha transparency kept intact, cutting transfer weight by ~6.4x. Design System Type Scale rework (mobile overflow fix, 2-column desktop layout) and migration of xxs micro-text tokens to xs.",
  },
  {
    version: '2.4.4',
    date: '2026-07-30',
    noteFr: 'Ajout des indicateurs de conformité et ratios de contraste WCAG sur les palettes de couleurs, documentation des breakpoints CSS responsive et structuration des fondations.',
    noteEn: 'Added WCAG compliance indicators and contrast ratios on color palettes, documented responsive CSS breakpoints, and structured foundations.',
  },
  {
    version: '2.4.3',
    date: '2026-07-29',
    noteFr: 'Divulgation progressive (progressive disclosure) du Changelog dans le Design System et bouton de bascule d\'historique.',
    noteEn: 'Progressive disclosure for the Design System Changelog with historical versions toggle button.',
  },
  {
    version: '2.4.2',
    date: '2026-07-22',
    noteFr: 'Badge pill dans les filtres projets, tooltip long-press global (mobile), et ajout du sous-domaine ds.frederickarmando.fr.',
    noteEn: 'Badge pill inside project filters, global long-press tooltip (mobile), and ds.frederickarmando.fr subdomain redirect.',
  },
  {
    version: '2.4.1',
    date: '2026-07-21',
    noteFr: 'Refonte complète du catalogue du Design System : intégration des composants, cartes métriques, navigation et i18n FR/EN.',
    noteEn: 'Complete Design System catalog revamp: component integration, metric cards, navigation, and FR/EN i18n.',
  },
  {
    version: '2.4.0',
    date: '2026-07-16',
    noteFr: 'Ajout du Design System stable (v2.4.0), refonte du panel d\'accessibilité et mise à jour du CV.',
    noteEn: 'Added stable Design System (v2.4.0), revamped accessibility panel, and updated resume.',
  },
  {
    version: '2.3.4',
    date: '2026-07-15',
    noteFr: 'Optimisation SEO/GEO avancée, structured data enrichi avec abstract sémantique et seeks.',
    noteEn: 'Advanced SEO/GEO optimization, enriched structured data with semantic abstract and seeks.',
  },
  {
    version: '2.3.3',
    date: '2026-07-15',
    noteFr: 'Résolution des conflits d\'initialisation du carrousel de projets sur mobile.',
    noteEn: 'Fixed project carousel initialization conflicts on mobile devices.',
  },
  {
    version: '2.3.2',
    date: '2026-07-13',
    noteFr: 'Intégration du système de pré-rendu statique postbuild.js et configuration du routage SPA Apache.',
    noteEn: 'Integrated postbuild.js static pre-rendering system and configured Apache SPA routing.',
  },
  {
    version: '2.3.1',
    date: '2026-07-12',
    noteFr: 'Affinage de l\'expérience utilisateur, fluidification des parcours et ajustement des micro-interactions.',
    noteEn: 'User experience refinement, smoother user flows, and micro-interaction adjustments.',
  },
  {
    version: '2.3.0',
    date: '2026-07-12',
    noteFr: 'Implémentation du support GeoJSON pour le traitement et l\'affichage des données géographiques.',
    noteEn: 'Implementation of GeoJSON support for processing and displaying geographic data.',
  },
  {
    version: '2.2.4',
    date: '2026-07-05',
    noteFr: 'Restructuration globale de l\'architecture du projet, des dossiers et des composants pour une meilleure maintenabilité.',
    noteEn: 'Comprehensive restructuring of project architecture, folder structure, and components for better maintainability.',
  },
  {
    version: '2.2.3',
    date: '2026-07-04',
    noteFr: 'Amélioration continue de la qualité du code (refactoring, renforcement du typage et nettoyage technique).',
    noteEn: 'Continuous code quality improvement (refactoring, stricter typing, and technical cleanup).',
  },
  {
    version: '2.2.2',
    date: '2026-07-04',
    noteFr: 'Révision, enrichissement et optimisation de la structure des contenus textuels et médias.',
    noteEn: 'Review, enrichment, and structural optimization of textual and media content.',
  },
  {
    version: '2.2.1',
    date: '2026-07-03',
    noteFr: 'Optimisation des performances globales, réduction du bundle size et amélioration des temps de chargement.',
    noteEn: 'Overall performance optimization, bundle size reduction, and page load time improvements.',
  },
  {
    version: '2.2.0',
    date: '2026-04-19',
    noteFr: 'Renforcement de l\'accessibilité globale (navigation au clavier, contrastes, attributs ARIA) pour un portfolio plus inclusif.',
    noteEn: 'Global accessibility enhancement (keyboard navigation, color contrast, ARIA attributes) for a more inclusive portfolio.',
  },
  {
    version: '2.1.0',
    date: '2026-04-18',
    noteFr: 'Configuration complète des métadonnées Open Graph pour optimiser les aperçus lors du partage sur les réseaux sociaux.',
    noteEn: 'Complete Open Graph metadata setup to optimize preview cards across social media networks.',
  },
  {
    version: '2.0.2',
    date: '2026-04-08',
    noteFr: 'Refonte visuelle des arrière-plans avec l\'intégration de mesh gradients dynamiques.',
    noteEn: 'Visual background redesign featuring dynamic mesh gradient integration.',
  },
  {
    version: '2.0.1',
    date: '2026-03-31',
    noteFr: 'Ajout d\'easter eggs interactifs pour récompenser l\'exploration et enrichir l\'expérience de découverte.',
    noteEn: 'Added interactive easter eggs to reward exploration and enrich the discovery experience.',
  },
  {
    version: '2.0.0',
    date: '2026-03-30',
    noteFr: 'Lancement de la refonte du portfolio propulsé par React. Intégration d\'un mode Light/Dark, d\'un système de traductions dynamiques et migration de la quasi-intégralité du contenu historique.',
    noteEn: 'Launch of the React-powered portfolio redesign. Integrated Light/Dark modes, dynamic translation system, and migrated nearly all historical content.',
  },
];

function TooltipDemo({ t }) {
  return (
    <div className="ds-card" style={{ padding: '24px', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
      <h4 style={{ marginBottom: '8px' }}>{t.tooltipTitle}</h4>
      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-muted)', marginBottom: '16px' }}>
        {t.tooltipDesc}
      </p>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Button
          variant="secondary"
          icon={IconSettings}
          iconOnly={true}
          title={t.tooltipNativeTitle}
        />
      </div>
    </div>
  );
}

export default function DesignSystem({ isModal = false }) {
  const { language } = useLanguage();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const currentVersion = __APP_VERSION__ || '2.6.0';

  // Modal swipe-down drag state
  const [translateY, setTranslateY] = useState(0);
  const translateYRef = useRef(0);        // mirror of translateY for use inside closures
  const [isDraggingStyle, setIsDraggingStyle] = useState(false);
  const [isEntering, setIsEntering] = useState(true); // removed after entrance animation
  const modalRef = useRef(null);
  const shellRef = useRef(null);

  // Keep translateYRef in sync
  const setDragY = (y) => {
    translateYRef.current = y;
    setTranslateY(y);
  };

  // Active filter state for auditing ProjectFilter real component
  const [activeFilter, setActiveFilter] = useState('all');

  // Progressive disclosure for Changelog entries
  const [showAllChangelog, setShowAllChangelog] = useState(false);

  useEffect(() => {
    if (!isModal) return undefined;

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        navigate(-1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isModal, navigate]);

  // Window-level drag: attach move/up on window so the sheet follows
  // the finger/cursor regardless of what element is under the pointer.
  const handlePointerDown = (e) => {
    if (e.target.closest('button, a, input, select, textarea')) return;

    const startY = e.clientY - translateYRef.current;
    setIsDraggingStyle(true);

    const onMove = (moveEvt) => {
      const newY = Math.max(0, moveEvt.clientY - startY);
      setDragY(newY);
    };

    const onUp = () => {
      setIsDraggingStyle(false);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);

      if (translateYRef.current > window.innerHeight * 0.25) {
        navigate(-1);
      } else {
        setDragY(0);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  const dragHandlers = { onPointerDown: handlePointerDown };

  const t = useMemo(() => {
    const dict = {
      fr: {
        title: 'Design System',
        subtitle: 'ds.frederickarmando.fr',
        introTitle: 'Philosophie & Architecture Code',
        introText: 'Documentation technique exacte du code source du site Frederick Armando. Extraction directe des tokens CSS rattachés aux racines de l\'application (`tokens.css`), des composants atomiques React réels (`Button`, `BottomNav`, `ProjectFilter`) et des spécifications d\'accessibilité.',
        tokensTitle: 'Tokens Visuels (tokens.css)',
        tokensText: 'Les variables CSS natives déclarées sur `:root` et adaptées au mode sombre (`[data-theme="dark"]`).',
        colorsLight: 'Palette Mode Clair (Light)',
        colorsDark: 'Palette Mode Sombre (Dark)',
        typography: 'Typographie (Core Sans C)',
        typographyScaleTitle: 'Échelle de taille',
        typographyWeightsTitle: 'Graisses (Font Weights)',
        typographyLineHeightTitle: 'Interlignage (Line Height)',
        typographyLineHeightBody: 'Corps de texte',
        typographyLineHeightHeading: 'Titres',
        spacing: 'Grille d\'Espacement (8pt Grid)',
        spacingText: 'Valeurs régulières d\'espacement basées sur la grille 8pt.',
        breakpoints: 'Breakpoints Responsive CSS',
        breakpointsText: 'Seuils officiels de mise en page réactive utilisés à travers le site.',
        componentsTitle: 'Catalogue de Composants Réels',
        componentsText: 'Les composants React authentiques extraits du codebase sans altération.',
        
        btnTitle: 'Composant <Button /> (src/components/Button.jsx)',
        btnDesc: 'Le composant bouton principal supportant le ripple effect, les icônes, les badges d\'action et la déclinaison sous forme de lien sans bordure superflue.',
        btnPrimary: 'Bouton Primaire',
        btnSecondary: 'Bouton Secondaire',
        btnTertiary: 'Bouton Tertiaire',
        btnWithBadge: 'Avec Badge',
        
        badgeTitle: '<Badge /> (.chip / .project-tag)',
        badgeDesc: 'Structure unifiée pour les étiquettes d\'information de l\'application (.chip et .project-tag).',
        badgeRole: 'Lead Product Designer',
        badgeCompany: 'Michelin',
        
        filterTitle: 'Filtres Projets (.project-filter)',
        filterDesc: 'Boutons d\'onglets de filtrage utilisés sur la page Projets avec état sélectionné `aria-pressed="true"`.',
        filterAll: 'Tous les projets',
        filterB2C: 'B2C',
        filterAI: 'IA & Chatbot',
        
        navTitle: 'Barre de Navigation Mobile (.bottom-nav & .nav-item)',
        navDesc: 'Composants de la barre de navigation inférieure mobile (src/components/BottomNav.jsx).',
        navHome: 'Accueil',
        navProfile: 'Profil',
        navProjects: 'Projets',
        navContact: 'Contact',

        tldrTitle: 'TL;DR – Résumé Exécutif (.case-study-section--summary)',
        tldrDesc: 'Bloc de synthèse utilisé en tête de chaque étude de cas (src/pages/ProjectCaseStudy.jsx → ExecutiveSummary).',
        tldrBody: 'Refonte de l\'expérience de commande en ligne pour 3 000 points de vente professionnels — réduction du temps de commande de <strong>40 %</strong> et hausse du taux de satisfaction de <strong>+18 pts NPS</strong>.',

        metricsTitle: 'Cards Métriques (.case-study-metrics / .case-study-metric)',
        metricsDesc: 'Grille de 4 colonnes de cartes de contexte projet (src/pages/ProjectCaseStudy.jsx). Utilisées pour rôle, durée, méthode et technologie.',
        metricRoleTitle: 'Lead Product Designer',
        metricRoleDetail: 'Stratégie UX, research utilisateur, prototypage et tests',
        metricCompanyTitle: 'Michelin · B2B',
        metricCompanyDetail: 'Secteur automobile & pneumatiques',
        metricTechTitle: 'Figma · Design System',
        metricTechDetail: 'Prototypes haute-fidélité, documentation composants',
        metricDurationTitle: '8 mois · 2023–2024',
        metricDurationDetail: 'Discovery → Delivery, sprints bi-hebdomadaires',

        tooltipTitle: 'Tooltip ([data-tooltip])',
        tooltipDesc: 'Tooltip CSS pur via l\'attribut `data-tooltip` et le pseudo-élément `::before` (shell-home.css). Déclenché au survol et au focus clavier. Aussi natif sur les boutons iconOnly via `title`.',
        tooltipBtnText: 'Survole-moi',
        tooltipBtnTooltip: 'Tooltip sur un bouton',
        tooltipNativeTitle: 'Paramètres (tooltip natif via title)',

        futureProofingTitle: 'Future-proofing: Chatbot & IA (GenUI)',
        futureProofingText: 'Spécifications techniques pour l\'intégration future de modules conversationnels et d\'agents IA.',
        waitingState: 'État d\'attente / Réflexion (Pulse)',
        waitingDesc: 'Structure d’état d’attente pour l’agent (Pensée, recherche d’API). Prévu avec une micro-animation de pulsation sur le contour du widget et l’intégration de Skeleton loaders conversationnels.',
        feedbackState: 'Retour utilisateur (Rating & Copy)',
        feedbackDesc: 'Composants de retour d’informations utilisateurs (Pouce levé / baissé, copier-coller) à implémenter directement sous les blocs de réponse textuels de l’IA.',
        flowState: 'Flux conversationnel (User/Bot)',
        flowDesc: 'Gestionnaire de flux conversationnel alternant entre les messages utilisateur (`user-bubble` alignée à droite) et les réponses de l’agent (`bot-bubble` alignée à gauche avec avatar).',
        
        changelogTitle: 'Changelog System',
        expandChangelog: (ver) => (
          <>
            Historique des versions<span className="ds-changelog__btn-suffix"> ({ver} et inférieures)</span>
          </>
        ),
        collapseChangelog: 'Réduire l\'historique',
        currentVer: 'Version active',
        backToHome: 'Dépôt GitHub',
        secretBtn: 'Le côté obscur',
        projectsBtn: 'Découvrir mes projets',
        githubBtn: 'Dépôt GitHub',
        contactBtn: 'Me contacter',
        closeModal: 'Fermer le Design System',
        seoDescription: 'Spécifications et catalogue de composants réels du design system du portfolio de Frederick Armando.'
      },
      en: {
        title: 'Design System',
        subtitle: 'ds.frederickarmando.fr',
        introTitle: 'Philosophy & Code Architecture',
        introText: 'Strict technical documentation of the actual source code of Frederick Armando portfolio website. Direct extraction of root CSS tokens (`tokens.css`), authentic React components (`Button`, `BottomNav`, `ProjectFilter`), and accessibility specifications.',
        tokensTitle: 'Visual Tokens (tokens.css)',
        tokensText: 'Native CSS variables attached to `:root` and adapted for dark mode (`[data-theme="dark"]`).',
        colorsLight: 'Light Mode Palette',
        colorsDark: 'Dark Mode Palette',
        typography: 'Typography (Core Sans C)',
        typographyScaleTitle: 'Type Scale',
        typographyWeightsTitle: 'Font Weights',
        typographyLineHeightTitle: 'Line Height',
        typographyLineHeightBody: 'Body text',
        typographyLineHeightHeading: 'Headings',
        spacing: 'Spacing System (8pt Grid)',
        spacingText: 'Regular spacing values based on the 8pt grid.',
        breakpoints: 'Responsive CSS Breakpoints',
        breakpointsText: 'Official layout breakpoint thresholds used across the application.',
        componentsTitle: 'Real Components Catalog',
        componentsText: 'Authentic React components extracted directly from the existing codebase.',
        
        btnTitle: '<Button /> Component (src/components/Button.jsx)',
        btnDesc: 'Main button component supporting ripple effect, icons, action badges, and link variants without extra borders.',
        btnPrimary: 'Primary Button',
        btnSecondary: 'Secondary Button',
        btnTertiary: 'Tertiary Button',
        btnWithBadge: 'With Badge',

        badgeTitle: '<Badge /> (.chip / .project-tag)',
        badgeDesc: 'Unified structure for application tags and chips (.chip and .project-tag).',
        badgeRole: 'Lead Product Designer',
        badgeCompany: 'Michelin',

        filterTitle: 'Project Filters (.project-filter)',
        filterDesc: 'Filter tab buttons used on Projects page with selected state `aria-pressed="true"`.',
        filterAll: 'All projects',
        filterB2C: 'B2C',
        filterAI: 'AI & Chatbot',

        navTitle: 'Mobile Navigation Bar (.bottom-nav & .nav-item)',
        navDesc: 'Mobile bottom navigation components (src/components/BottomNav.jsx).',
        navHome: 'Home',
        navProfile: 'Profile',
        navProjects: 'Projects',
        navContact: 'Contact',

        tldrTitle: 'TL;DR – Executive Summary (.case-study-section--summary)',
        tldrDesc: 'Summary block placed at the top of each case study (src/pages/ProjectCaseStudy.jsx → ExecutiveSummary).',
        tldrBody: 'Redesigning the online ordering experience for 3,000 professional stores — <strong>40%</strong> ordering time reduction and <strong>+18 pts NPS</strong> increase.',

        metricsTitle: 'Metrics Cards (.case-study-metrics / .case-study-metric)',
        metricsDesc: '4-column project context grid (src/pages/ProjectCaseStudy.jsx). Used for role, duration, methodology, and tech stack.',
        metricRoleTitle: 'Lead Product Designer',
        metricRoleDetail: 'UX strategy, user research, prototyping and testing',
        metricCompanyTitle: 'Michelin · B2B',
        metricCompanyDetail: 'Automotive & tyre industry',
        metricTechTitle: 'Figma · Design System',
        metricTechDetail: 'High-fidelity prototypes, component specs',
        metricDurationTitle: '8 months · 2023–2024',
        metricDurationDetail: 'Discovery → Delivery, bi-weekly sprints',

        tooltipTitle: 'Tooltip ([data-tooltip])',
        tooltipDesc: 'Pure CSS tooltip via `data-tooltip` attribute and `::before` pseudo-element (shell-home.css). Triggered on hover and keyboard focus. Also native on iconOnly buttons via `title`.',
        tooltipBtnText: 'Hover me',
        tooltipBtnTooltip: 'Tooltip on a button',
        tooltipNativeTitle: 'Settings (native tooltip via title)',

        futureProofingTitle: 'Future-proofing: Chatbot & AI (GenUI)',
        futureProofingText: 'Technical specifications ready for upcoming conversational modules and AI agents.',
        waitingState: 'Thinking State (Pulse)',
        waitingDesc: 'Agent waiting state structure (Thinking, API querying). Designed with pulsing border micro-animations and conversational Skeleton loaders.',
        feedbackState: 'User Feedback System (Rating & Copy)',
        feedbackDesc: 'User feedback components (Thumbs up/down, copy to clipboard) ready for insertion under AI text responses.',
        flowState: 'Conversational Stream (User/Bot)',
        flowDesc: 'Conversational stream manager alternating user messages (`user-bubble` aligned right) and agent responses (`bot-bubble` aligned left with avatar).',

        changelogTitle: 'System Changelog',
        expandChangelog: (ver) => (
          <>
            Version history<span className="ds-changelog__btn-suffix"> ({ver} and earlier)</span>
          </>
        ),
        collapseChangelog: 'Collapse history',
        currentVer: 'Active Version',
        backToHome: 'GitHub Repository',
        secretBtn: 'The Dark Side',
        projectsBtn: 'Discover my projects',
        githubBtn: 'GitHub Repository',
        contactBtn: 'Contact Me',
        closeModal: 'Close Design System',
        seoDescription: 'Specifications and real component catalog of Frederick Armando\'s portfolio design system.'
      }
    };
    return dict[language] ?? dict.fr;
  }, [language]);

  useSEO({
    title: `Design System | Frederick Armando`,
    description: t.seoDescription,
    image: '/assets/OG_Main.png',
    urlPath: '/design-system'
  });

  const contentMarkup = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
      {/* Introduction */}
      <div>
        <h2 style={{ fontSize: 'var(--font-size-3xl)', marginBottom: '16px', borderBottom: '1px solid var(--color-border)', paddingBottom: '8px' }}>{t.introTitle}</h2>
        <p style={{ color: 'var(--color-body)', lineHeight: '1.6' }}>{t.introText}</p>
      </div>

      {/* Visual Tokens */}
      <div>
        <h2 style={{ fontSize: 'var(--font-size-3xl)', marginBottom: '16px', borderBottom: '1px solid var(--color-border)', paddingBottom: '8px' }}>{t.tokensTitle}</h2>
        <p style={{ color: 'var(--color-muted)', marginBottom: '24px' }}>{t.tokensText}</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))', gap: '24px' }}>
          {/* Colors Light */}
          <div className="ds-card" style={{ padding: '20px', background: '#ffffff', color: '#12131a', borderRadius: 'var(--radius-lg)', border: '1px solid #e6e8ef' }}>
            <h4 style={{ marginBottom: '16px', color: '#12131a' }}>{t.colorsLight}</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#385AF9', flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ display: 'block', fontSize: 'var(--font-size-md)', color: '#12131a' }}>Primary Blue</strong>
                    <code style={{ fontSize: '11px', color: '#7a8192', display: 'block', wordBreak: 'break-word', lineHeight: 1.3 }}>--color-primary (#385AF9)</code>
                  </div>
                </div>
                <span className="chip" style={{ fontSize: '10px', padding: '2px 6px', fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0, background: 'rgba(56, 90, 249, 0.1)', color: '#385AF9', border: '1px solid rgba(56, 90, 249, 0.2)' }}>
                  AA (4.8:1)
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#12131a', flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ display: 'block', fontSize: 'var(--font-size-md)', color: '#12131a' }}>Ink Text</strong>
                    <code style={{ fontSize: '11px', color: '#7a8192', display: 'block', wordBreak: 'break-word', lineHeight: 1.3 }}>--color-ink (#12131a)</code>
                  </div>
                </div>
                <span className="chip" style={{ fontSize: '10px', padding: '2px 6px', fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0, background: 'rgba(18, 19, 26, 0.08)', color: '#12131a', border: '1px solid rgba(18, 19, 26, 0.15)' }}>
                  AAA (18.6:1)
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#3e4250', flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ display: 'block', fontSize: 'var(--font-size-md)', color: '#12131a' }}>Body Text</strong>
                    <code style={{ fontSize: '11px', color: '#7a8192', display: 'block', wordBreak: 'break-word', lineHeight: 1.3 }}>--color-body (#3e4250)</code>
                  </div>
                </div>
                <span className="chip" style={{ fontSize: '10px', padding: '2px 6px', fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0, background: 'rgba(62, 66, 80, 0.08)', color: '#3e4250', border: '1px solid rgba(62, 66, 80, 0.15)' }}>
                  AAA (10.2:1)
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#e6e8ef', border: '1px solid #7a8192', flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ display: 'block', fontSize: 'var(--font-size-md)', color: '#12131a' }}>Border Color</strong>
                    <code style={{ fontSize: '11px', color: '#7a8192', display: 'block', wordBreak: 'break-word', lineHeight: 1.3 }}>--color-border (#e6e8ef)</code>
                  </div>
                </div>
                <span className="chip" style={{ fontSize: '10px', padding: '2px 6px', fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0, background: '#f4f5f8', color: '#7a8192', border: '1px solid #e6e8ef' }}>
                  UI Border
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#ede9ff', border: '1px solid #6f5cff', flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ display: 'block', fontSize: 'var(--font-size-md)', color: '#12131a' }}>Purple Accent</strong>
                    <code style={{ fontSize: '11px', color: '#7a8192', display: 'block', wordBreak: 'break-word', lineHeight: 1.3 }}>--color-purple-500 (#6f5cff)</code>
                  </div>
                </div>
                <span className="chip" style={{ fontSize: '10px', padding: '2px 6px', fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0, background: '#ede9ff', color: '#5542e0', border: '1px solid rgba(111, 92, 255, 0.3)' }}>
                  AA (4.6:1)
                </span>
              </div>
            </div>
          </div>

          {/* Colors Dark */}
          <div className="ds-card" style={{ padding: '20px', background: '#14151f', color: '#e4e5ed', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
            <h4 style={{ marginBottom: '16px', color: '#e4e5ed' }}>{t.colorsDark}</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#8DA2FF', flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ display: 'block', fontSize: 'var(--font-size-md)', color: '#e4e5ed' }}>Primary Blue</strong>
                    <code style={{ fontSize: '11px', color: '#7c809a', display: 'block', wordBreak: 'break-word', lineHeight: 1.3 }}>--color-primary (#8DA2FF)</code>
                  </div>
                </div>
                <span className="chip" style={{ fontSize: '10px', padding: '2px 6px', fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0, background: 'rgba(141, 162, 255, 0.15)', color: '#8DA2FF', border: '1px solid rgba(141, 162, 255, 0.3)' }}>
                  AAA (10.5:1)
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#e4e5ed', flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ display: 'block', fontSize: 'var(--font-size-md)', color: '#e4e5ed' }}>Ink Text</strong>
                    <code style={{ fontSize: '11px', color: '#7c809a', display: 'block', wordBreak: 'break-word', lineHeight: 1.3 }}>--color-ink (#e4e5ed)</code>
                  </div>
                </div>
                <span className="chip" style={{ fontSize: '10px', padding: '2px 6px', fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0, background: 'rgba(228, 229, 237, 0.12)', color: '#e4e5ed', border: '1px solid rgba(228, 229, 237, 0.25)' }}>
                  AAA (16.2:1)
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: '#b0b3c4', flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ display: 'block', fontSize: 'var(--font-size-md)', color: '#e4e5ed' }}>Body Text</strong>
                    <code style={{ fontSize: '11px', color: '#7c809a', display: 'block', wordBreak: 'break-word', lineHeight: 1.3 }}>--color-body (#b0b3c4)</code>
                  </div>
                </div>
                <span className="chip" style={{ fontSize: '10px', padding: '2px 6px', fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0, background: 'rgba(176, 179, 196, 0.12)', color: '#b0b3c4', border: '1px solid rgba(176, 179, 196, 0.25)' }}>
                  AAA (9.8:1)
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.08)', border: '1px solid #7c809a', flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ display: 'block', fontSize: 'var(--font-size-md)', color: '#e4e5ed' }}>Border Color</strong>
                    <code style={{ fontSize: '11px', color: '#7c809a', display: 'block', wordBreak: 'break-word', lineHeight: 1.3 }}>--color-border (rgba white 8%)</code>
                  </div>
                </div>
                <span className="chip" style={{ fontSize: '10px', padding: '2px 6px', fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0, background: 'rgba(255, 255, 255, 0.05)', color: '#7c809a', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                  UI Border
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(111, 92, 255, 0.12)', border: '1px solid #8a7aff', flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <strong style={{ display: 'block', fontSize: 'var(--font-size-md)', color: '#e4e5ed' }}>Purple Accent</strong>
                    <code style={{ fontSize: '11px', color: '#7c809a', display: 'block', wordBreak: 'break-word', lineHeight: 1.3 }}>--color-purple-500 (#8a7aff)</code>
                  </div>
                </div>
                <span className="chip" style={{ fontSize: '10px', padding: '2px 6px', fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0, background: 'rgba(138, 122, 255, 0.15)', color: '#a295ff', border: '1px solid rgba(138, 122, 255, 0.3)' }}>
                  AAA (7.2:1)
                </span>
              </div>
            </div>
          </div>

          {/* Typography */}
          <div className="ds-card" style={{ padding: '20px', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', gridColumn: '1 / -1' }}>
            <h4 style={{ marginBottom: '20px' }}>{t.typography}</h4>

            {/* Font Family */}
            <div style={{ marginBottom: '24px', paddingBottom: '20px', borderBottom: '1px solid var(--color-border)' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', display: 'block', marginBottom: '10px' }}>Font Family</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px 16px', background: 'var(--color-primary-100)', borderRadius: '10px' }}>
                <code style={{ fontSize: '12px', color: 'var(--color-primary)', fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0 }}>--font-family</code>
                <span style={{ fontFamily: 'var(--font-family)', fontWeight: 600, fontSize: 'var(--font-size-lg)' }}>'Core Sans C', system-ui, sans-serif</span>
              </div>
            </div>

            {/* Type Scale */}
            <div style={{ marginBottom: '24px', paddingBottom: '20px', borderBottom: '1px solid var(--color-border)' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', display: 'block', marginBottom: '12px' }}>{t.typographyScaleTitle}</span>
              <div className="ds-type-scale">
                {[
                  { token: '--font-size-xs',  value: '0.75rem',   px: '12px', label: 'XS - Microcopy, timestamps',     weight: 400 },
                  { token: '--font-size-sm',  value: '0.8125rem', px: '13px', label: 'SM - Tags, secondary text',       weight: 400 },
                  { token: '--font-size-md',  value: '0.875rem',  px: '14px', label: 'MD - Body text (default)',        weight: 400 },
                  { token: '--font-size-lg',  value: '0.9375rem', px: '15px', label: 'LG - Body large / intro',         weight: 400 },
                  { token: '--font-size-xl',  value: '1rem',      px: '16px', label: 'XL - H4 / section labels',        weight: 600 },
                  { token: '--font-size-2xl', value: '1.125rem', px: '18px', label: '2XL - H3 / card titles',         weight: 600 },
                  { token: '--font-size-3xl', value: '1.25rem',   px: '20px', label: '3XL - H2 / subtitles',            weight: 700 },
                  { token: '--font-size-4xl', value: '1.5rem',    px: '24px', label: '4XL - H1 / title',               weight: 800 },
                ].map(({ token, value, px, label, weight }) => (
                  <div key={token} className="ds-type-scale__row">
                    <code className="ds-type-scale__token">{token}</code>
                    <span className="ds-type-scale__val">{value} ({px})</span>
                    <span className="ds-type-scale__label" style={{ fontSize: value, fontWeight: weight }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Font Weights */}
            <div style={{ marginBottom: '24px', paddingBottom: '20px', borderBottom: '1px solid var(--color-border)' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', display: 'block', marginBottom: '12px' }}>{t.typographyWeightsTitle}</span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))', gap: '8px' }}>
                {[
                  { weight: 400, name: 'Regular',    usage: 'Body text' },
                  { weight: 500, name: 'Medium',     usage: 'Nav links, labels' },
                  { weight: 600, name: 'SemiBold',   usage: 'Buttons, chips' },
                  { weight: 700, name: 'Bold',       usage: 'H2, card titles' },
                  { weight: 800, name: 'ExtraBold',  usage: 'H1, hero' },
                ].map(({ weight, name, usage }) => (
                  <div key={weight} style={{ padding: '12px', background: 'var(--color-primary-100)', borderRadius: '10px', textAlign: 'center' }}>
                    <div style={{ fontSize: 'var(--font-size-3xl)', fontWeight: weight, lineHeight: 1.1, marginBottom: '6px' }}>Ag</div>
                    <code style={{ fontSize: '10px', color: 'var(--color-primary)', fontWeight: 700, display: 'block' }}>{weight}</code>
                    <span style={{ fontSize: '11px', fontWeight: 600, display: 'block' }}>{name}</span>
                    <span style={{ fontSize: '10px', color: 'var(--color-muted)', display: 'block', marginTop: '2px' }}>{usage}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Line Heights */}
            <div>
              <span style={{ fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-muted)', display: 'block', marginBottom: '12px' }}>{t.typographyLineHeightTitle}</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: 'var(--color-primary-100)', borderRadius: '10px' }}>
                  <div>
                    <span style={{ fontWeight: 600, fontSize: 'var(--font-size-sm)', display: 'block' }}>{t.typographyLineHeightBody}</span>
                    <span style={{ fontSize: '11px', color: 'var(--color-muted)' }}>--font-size-md → --font-size-lg</span>
                  </div>
                  <code style={{ fontSize: '11px', color: 'var(--color-primary)', fontWeight: 700 }}>1.6</code>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', background: 'var(--color-primary-100)', borderRadius: '10px' }}>
                  <div>
                    <span style={{ fontWeight: 600, fontSize: 'var(--font-size-sm)', display: 'block' }}>{t.typographyLineHeightHeading}</span>
                    <span style={{ fontSize: '11px', color: 'var(--color-muted)' }}>--font-size-3xl → --font-size-4xl</span>
                  </div>
                  <code style={{ fontSize: '11px', color: 'var(--color-primary)', fontWeight: 700 }}>1.2 – 1.3</code>
                </div>
              </div>
            </div>
          </div>

          {/* Spacing Grid & Responsive Breakpoints */}
          <div className="ds-card" style={{ padding: '20px', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)', gridColumn: '1 / -1' }}>
            <h4 style={{ marginBottom: '16px' }}>{t.spacing}</h4>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-muted)', marginBottom: '12px' }}>{t.spacingText}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ background: 'var(--color-primary-100)', padding: '8px', borderRadius: '6px' }}>
                <strong>4px</strong>
                <div style={{ height: '4px', background: 'var(--color-primary)', marginTop: '8px' }} />
              </div>
              <div style={{ background: 'var(--color-primary-100)', padding: '8px', borderRadius: '6px' }}>
                <strong>8px</strong>
                <div style={{ height: '8px', background: 'var(--color-primary)', marginTop: '8px' }} />
              </div>
              <div style={{ background: 'var(--color-primary-100)', padding: '8px', borderRadius: '6px' }}>
                <strong>16px</strong>
                <div style={{ height: '16px', background: 'var(--color-primary)', marginTop: '8px' }} />
              </div>
              <div style={{ background: 'var(--color-primary-100)', padding: '8px', borderRadius: '6px' }}>
                <strong>24px</strong>
                <div style={{ height: '24px', background: 'var(--color-primary)', marginTop: '8px' }} />
              </div>
              <div style={{ background: 'var(--color-primary-100)', padding: '8px', borderRadius: '4px' }}>
                <strong>32px</strong>
                <div style={{ height: '32px', background: 'var(--color-primary)', marginTop: '8px' }} />
              </div>
            </div>

            <h4 style={{ marginBottom: '8px', paddingTop: '16px', borderTop: '1px solid var(--color-border)' }}>{t.breakpoints}</h4>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-muted)', marginBottom: '12px' }}>{t.breakpointsText}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: 'var(--color-primary-100)', borderRadius: '8px' }}>
                <span style={{ fontWeight: 600, fontSize: 'var(--font-size-sm)' }}>Mobile</span>
                <code style={{ fontSize: '11px', color: 'var(--color-primary)', fontWeight: 700 }}>&lt; 768px</code>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: 'var(--color-primary-100)', borderRadius: '8px' }}>
                <span style={{ fontWeight: 600, fontSize: 'var(--font-size-sm)' }}>Tablet</span>
                <code style={{ fontSize: '11px', color: 'var(--color-primary)', fontWeight: 700 }}>768px – 1023px</code>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 12px', background: 'var(--color-primary-100)', borderRadius: '8px' }}>
                <span style={{ fontWeight: 600, fontSize: 'var(--font-size-sm)' }}>Desktop</span>
                <code style={{ fontSize: '11px', color: 'var(--color-primary)', fontWeight: 700 }}>1024px+</code>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Real Codebase Components Catalog */}
      <div>
        <h2 style={{ fontSize: 'var(--font-size-3xl)', marginBottom: '16px', borderBottom: '1px solid var(--color-border)', paddingBottom: '8px' }}>{t.componentsTitle}</h2>
        <p style={{ color: 'var(--color-muted)', marginBottom: '24px' }}>{t.componentsText}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* 1. Button Component (<Button />) */}
          <div className="ds-card" style={{ padding: '24px', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
            <h4 style={{ marginBottom: '8px' }}>{t.btnTitle}</h4>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-muted)', marginBottom: '16px' }}>
              {t.btnDesc}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
              <div>
                <Button variant="primary" icon={IconMail}>{t.btnPrimary}</Button>
                <code style={{ display: 'block', marginTop: '8px', fontSize: '11px', textAlign: 'center', color: 'var(--color-muted)' }}>variant="primary"</code>
              </div>
              <div>
                <Button variant="secondary" icon={IconPhone}>{t.btnSecondary}</Button>
                <code style={{ display: 'block', marginTop: '8px', fontSize: '11px', textAlign: 'center', color: 'var(--color-muted)' }}>variant="secondary"</code>
              </div>
              <div>
                <Button variant="tertiary">{t.btnTertiary}</Button>
                <code style={{ display: 'block', marginTop: '8px', fontSize: '11px', textAlign: 'center', color: 'var(--color-muted)' }}>variant="tertiary"</code>
              </div>
              <div>
                <Button variant="primary" badge={3}>{t.btnWithBadge}</Button>
                <code style={{ display: 'block', marginTop: '8px', fontSize: '11px', textAlign: 'center', color: 'var(--color-muted)' }}>badge=&#123;3&#125;</code>
              </div>
              <div>
                <Button variant="secondary" icon={IconSettings} iconOnly={true} title="Settings" />
                <code style={{ display: 'block', marginTop: '8px', fontSize: '11px', textAlign: 'center', color: 'var(--color-muted)' }}>iconOnly=&#123;true&#125;</code>
              </div>
            </div>
          </div>

          {/* 2. Rationalised Badge/Tag (.chip & .project-tag) */}
          <div className="ds-card" style={{ padding: '24px', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
            <h4 style={{ marginBottom: '8px' }}>{t.badgeTitle}</h4>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-muted)', marginBottom: '16px' }}>
              {t.badgeDesc}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center' }}>
              <span className="chip">{t.badgeRole}</span>
              <span className="project-tag"><IconBuilding /> {t.badgeCompany}</span>
            </div>
          </div>

          {/* 3. Project Filter (.project-filter) */}
          <div className="ds-card" style={{ padding: '24px', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
            <h4 style={{ marginBottom: '8px' }}>{t.filterTitle}</h4>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-muted)', marginBottom: '16px' }}>
              {t.filterDesc}
            </p>
            <div className="project-filters__list" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {[
                { id: 'all', label: t.filterAll, count: 6 },
                { id: 'b2c', label: t.filterB2C, count: 3 },
              ].map((f) => (
                <button
                  key={f.id}
                  className={`project-filter${activeFilter === f.id ? ' project-filter--active' : ''}`}
                  type="button"
                  aria-pressed={activeFilter === f.id}
                  onClick={() => setActiveFilter(f.id)}
                >
                  <span>{f.label}</span>
              <span className="project-filter__badge">{f.count}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Bottom Nav Items (.nav-item) */}
          <div className="ds-card" style={{ padding: '24px', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
            <h4 style={{ marginBottom: '8px' }}>{t.navTitle}</h4>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-muted)', marginBottom: '16px' }}>
              {t.navDesc}
            </p>
            <div style={{ display: 'flex', gap: '24px', alignItems: 'center', background: 'var(--color-surface)', padding: '16px', borderRadius: '18px', border: '1px solid var(--color-border)' }}>
              <div className="nav-item nav-item--active">
                <span className="nav-item__icon"><IconHome /></span>
                <span className="nav-item__label">{t.navHome}</span>
              </div>
              <div className="nav-item">
                <span className="nav-item__icon"><IconFolderOpen /></span>
                <span className="nav-item__badge">6</span>
                <span className="nav-item__label">{t.navProjects}</span>
              </div>
            </div>
          </div>

          {/* 5. TL;DR / Executive Summary (.case-study-section--summary) */}
          <div className="ds-card" style={{ padding: '24px', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
            <h4 style={{ marginBottom: '8px' }}>{t.tldrTitle}</h4>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-muted)', marginBottom: '16px' }}>
              {t.tldrDesc}
            </p>
            <section className="case-study-section case-study-section--summary" style={{ marginTop: 0, marginBottom: 0 }}>
              <h3 className="case-study-summary__title">TL;DR</h3>
              <p className="case-study-summary__body" dangerouslySetInnerHTML={{ __html: t.tldrBody }} />
            </section>
          </div>

          {/* 6. Metric Cards (.case-study-metrics / .case-study-metric) */}
          <div className="ds-card" style={{ padding: '24px', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
            <h4 style={{ marginBottom: '8px' }}>{t.metricsTitle}</h4>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-muted)', marginBottom: '16px' }}>
              {t.metricsDesc}
            </p>
            <section className="case-study-metrics">
              <article className="case-study-metric">
                <IconLibraryBig />
                <h3>{t.metricRoleTitle}</h3>
                <p>{t.metricRoleDetail}</p>
              </article>
              <article className="case-study-metric">
                <IconBuilding />
                <h3>{t.metricCompanyTitle}</h3>
                <p>{t.metricCompanyDetail}</p>
              </article>
              <article className="case-study-metric">
                <IconSettings />
                <h3>{t.metricTechTitle}</h3>
                <p>{t.metricTechDetail}</p>
              </article>
              <article className="case-study-metric">
                <IconMail />
                <h3>{t.metricDurationTitle}</h3>
                <p>{t.metricDurationDetail}</p>
              </article>
            </section>
          </div>

          {/* 7. Tooltip ([data-tooltip]) */}
          <TooltipDemo t={t} />
        </div>
      </div>

      {/* Future Proofing IA */}
      <div style={{ background: 'rgba(56, 90, 249, 0.03)', border: '1px dashed var(--color-primary)', padding: '32px', borderRadius: 'var(--radius-lg)' }}>
        <h2 style={{ fontSize: 'var(--font-size-3xl)', marginBottom: '12px', color: 'var(--color-primary)' }}>
          {t.futureProofingTitle}
        </h2>
        <p style={{ color: 'var(--color-muted)', marginBottom: '24px' }}>{t.futureProofingText}</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
          <div style={{ background: 'var(--color-surface)', padding: '20px', borderRadius: '12px', border: '1px solid var(--color-border)' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-primary)', display: 'inline-block' }} />
              {t.waitingState}
            </h4>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-body)', lineHeight: '1.5' }}>
              {t.waitingDesc}
            </p>
          </div>

          <div style={{ background: 'var(--color-surface)', padding: '20px', borderRadius: '12px', border: '1px solid var(--color-border)' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-primary)', display: 'inline-block' }} />
              {t.feedbackState}
            </h4>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-body)', lineHeight: '1.5' }}>
              {t.feedbackDesc}
            </p>
          </div>

          <div style={{ background: 'var(--color-surface)', padding: '20px', borderRadius: '12px', border: '1px solid var(--color-border)' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-primary)', display: 'inline-block' }} />
              {t.flowState}
            </h4>
            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-body)', lineHeight: '1.5' }}>
              {t.flowDesc}
            </p>
          </div>
        </div>
      </div>

      {/* System Changelog */}
      <div id="changelog" className="ds-card" style={{ padding: '28px', background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-border)' }}>
        <h3 style={{ marginBottom: '24px', fontSize: 'var(--font-size-2xl)' }}>
          {t.changelogTitle}
        </h3>
        <div className="ds-changelog__timeline">
          {(showAllChangelog ? changelogData : changelogData.slice(0, 5)).map((item) => (
            <div key={item.version} className="ds-changelog__item">
              <span className="ds-changelog__node" aria-hidden="true" />
              <div className="ds-changelog__version">
                <strong className="ds-changelog__version-tag">v{item.version}</strong>
                <span className="ds-changelog__date">{item.date}</span>
              </div>
              <p className="ds-changelog__description">
                {language === 'fr' ? item.noteFr : item.noteEn}
              </p>
            </div>
          ))}
        </div>
        {changelogData.length > 5 && (
          <div style={{ marginTop: '24px' }}>
            <Button
              variant="secondary"
              className="btn--full-width"
              icon={showAllChangelog ? IconChevronUp : IconChevronDown}
              iconPosition="right"
              onClick={() => setShowAllChangelog((prev) => !prev)}
            >
              {showAllChangelog
                ? t.collapseChangelog
                : t.expandChangelog(`v${changelogData[5]?.version}`)}
            </Button>
          </div>
        )}
      </div>

      {/* Navigation Footer (Structure Case Studies) */}
      <div className="case-study__next-projects" style={{ marginTop: 0 }}>
          <div className="case-study__next-projects-left">
            <div className="case-study__next-projects-tertiary">
              <Button
                variant="tertiary"
                icon={IconCode}
                href="https://github.com/frederick-armando/react_portfolio"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.githubBtn}
              </Button>
              <Button
                variant="tertiary"
                icon={IconEclipse}
                to="/404"
              >
                {t.secretBtn}
              </Button>
            </div>
          </div>

          <div className="case-study__next-projects-right">
            <div className="case-study__next-projects-right-secondary">
              <Button
                variant="secondary"
                icon={IconFolderOpen}
                to="/projets"
              >
                {t.projectsBtn}
              </Button>
            </div>

            <div className="case-study__next-projects-right-primary">
              <Button
                variant="primary"
                icon={IconMessagesSquare}
                to="/contact"
              >
                {t.contactBtn}
              </Button>
            </div>
          </div>
        </div>
    </div>
  );

  if (isModal) {
    return (
      <div className="case-study-backdrop" onClick={() => navigate(-1)}>
        <div
          ref={modalRef}
          className={`case-study-modal${isEntering ? ' case-study-modal--entering' : ''}`}
          role="dialog"
          aria-modal="true"
          style={{
            transform: `translateY(${translateY}px)`,
            transition: isDraggingStyle ? 'none' : 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          onAnimationEnd={(e) => { if (e.target === e.currentTarget) setIsEntering(false); }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="case-study__header case-study__header--modal" {...dragHandlers}>
            <div className="case-study__handle-area">
              <div className="case-study__handle" />
            </div>
            <div className="case-study__header-content">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <IconLibraryBig />
                <h2 className="case-study__title" style={{ margin: 0 }}>{t.title}</h2>
                <span className="chip" style={{ background: 'var(--color-primary-100)', color: 'var(--color-primary)', fontWeight: '600', marginLeft: '4px' }}>
                  v{currentVersion}
                </span>
              </div>
              <Button variant="tertiary" onClick={() => navigate(-1)} icon={IconClose} iconOnly={true} className="case-study__close-btn" title={t.closeModal} />
            </div>
          </div>
          <div ref={shellRef} className="case-study-shell case-study-shell--scrollable">
            {contentMarkup}
          </div>
        </div>
      </div>
    );
  }

  // Standalone Page Mode
  return (
    <section className="section design-system-page">
      <div className="section__header" style={{ marginTop: '32px', marginBottom: 0 }}>
        <IconLibraryBig />
        <h1>{t.title}</h1>
        <span className="chip" style={{ background: 'var(--color-primary-100)', color: 'var(--color-primary)', fontWeight: '600', marginLeft: '4px' }}>
          v{currentVersion}
        </span>
      </div>
      {contentMarkup}
    </section>
  );
}

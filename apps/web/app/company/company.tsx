"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Activity, BookOpen, FlaskConical, ReceiptText, Rss } from "lucide-react";
import { BrandLockup } from "@/components/brand";
import { SectionHelp } from "@/components/section-help";
import { LanguageSelector, useI18n, type Locale } from "@/lib/i18n";
import { productDestinations, type ProductName } from "@/lib/product-navigation";
import styles from "./company.module.css";

const icons = { platform: Activity, pharma: FlaskConical, legal: BookOpen, finance: ReceiptText, "legal-feed": Rss };
const messages = {
  "en-CH": {
    title: "What changed?", subtitle: "See the source.",
    intro: "Helvetic Lens helps you trace a change in Swiss law, a medicine safety notice or a payment back to the original document.",
    products: "Choose a product",
    platform: "Follow sources, compare versions and review the changes that matter today.",
    pharma: "Track safety notices and regulatory decisions for each medicine.",
    legal: "Organise client research in shared dossiers with citations and source documents.",
    "legal-feed": "Follow Swiss legal topics and receive selected updates by email.",
    finance: "Match invoices to payments and check the receipt behind each figure, even offline.",
  },
  "de-CH": {
    title: "Was hat sich geändert?", subtitle: "Zur Quelle.",
    intro: "Mit Helvetic Lens finden Sie das Originaldokument zu einer Schweizer Gesetzesänderung, einer Arzneimittelwarnung oder einer Zahlung.",
    products: "Produkt wählen",
    platform: "Quellen verfolgen, Versionen vergleichen und die Änderungen des Tages prüfen.",
    pharma: "Sicherheitsmeldungen und Behördenentscheide für jedes Arzneimittel verfolgen.",
    legal: "Recherchen für Mandate mit Zitaten und Quellen in gemeinsamen Dossiers ordnen.",
    "legal-feed": "Schweizer Rechtsthemen verfolgen und ausgewählte Meldungen per E-Mail erhalten.",
    finance: "Rechnungen mit Zahlungen abgleichen und Belege zu jeder Zahl prüfen, auch offline.",
  },
  "fr-CH": {
    title: "Qu’est-ce qui change ?", subtitle: "Voir la source.",
    intro: "Avec Helvetic Lens, retrouvez le document original lié à une modification du droit suisse, une alerte sur un médicament ou un paiement.",
    products: "Choisir un produit",
    platform: "Suivez vos sources, comparez les versions et examinez les changements du jour.",
    pharma: "Suivez les alertes de sécurité et les décisions réglementaires par médicament.",
    legal: "Rassemblez recherches, citations et sources dans des dossiers clients partagés.",
    "legal-feed": "Suivez des sujets de droit suisse et recevez une sélection par e-mail.",
    finance: "Rapprochez factures et paiements et consultez les justificatifs, même hors ligne.",
  },
  "it-CH": {
    title: "Cosa è cambiato?", subtitle: "Vai alla fonte.",
    intro: "Con Helvetic Lens ritrovi il documento originale di una modifica del diritto svizzero, di un avviso su un farmaco o di un pagamento.",
    products: "Scegli un prodotto",
    platform: "Segui le fonti, confronta le versioni e verifica le novità del giorno.",
    pharma: "Segui gli avvisi di sicurezza e le decisioni delle autorità per ogni farmaco.",
    legal: "Organizza ricerche, citazioni e fonti in dossier condivisi per i clienti.",
    "legal-feed": "Segui temi di diritto svizzero e ricevi aggiornamenti selezionati via e-mail.",
    finance: "Abbina fatture e pagamenti e controlla i giustificativi anche offline.",
  },
  "rm-CH": {
    title: "Tge è sa midà?", subtitle: "Guarda la funtauna.",
    intro: "Cun Helvetic Lens chattas ti il document original tar ina midada dal dretg svizzer, in avertiment davart in medicament u in pajament.",
    products: "Tscherna in product",
    platform: "Suonda las funtaunas, cumpareglia las versiuns ed examinescha las midadas dal di.",
    pharma: "Suonda ils avis da segirezza e las decisiuns da las autoritads per mintga medicament.",
    legal: "Organisescha retschertgas, citats e funtaunas en dossiers cuminaivels per clients.",
    "legal-feed": "Suonda temas dal dretg svizzer e survegn novitads tschernidas per e-mail.",
    finance: "Cumpareglia quints e pajaments e controlla ils mussaments era senza internet.",
  },
} satisfies Record<Locale, Record<ProductName | "title" | "subtitle" | "intro" | "products", string>>;

// A fixed relief drawing keeps the public page independent of map services.
function Relief() {
  return (
    <svg className={styles.relief} viewBox="0 0 560 360" aria-hidden="true" fill="none">
      {Array.from({ length: 42 }, (_, i) => {
        const y = 126 + i * 4;
        const peak = 30 + i * 6;
        return <path key={i} stroke="currentColor" strokeWidth="1.15"
          d={`M0 ${y+80} Q64 ${y+50} 106 ${y+4} T176 ${y+14} L220 ${y-14} Q260 ${y-10} 311 ${peak} L340 ${peak+38} Q380 ${y-6} 432 ${y+22} T560 ${y+26}`} />;
      })}
      <circle cx="311" cy="133" r="94" stroke="#ec503f" strokeWidth="2" />
      <circle cx="311" cy="133" r="6" fill="#ec503f" />
      <path d="M311 0V117M311 149V360" stroke="#ec503f" strokeDasharray="2 5" />
    </svg>
  );
}

export function Company() {
  const { locale, t } = useI18n();
  useEffect(() => {
    if (window.location.pathname === "/" && window.location.hash === "#legal-feed") {
      window.location.replace("/today#legal-feed");
    }
  }, []);
  const copy = messages[locale];
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <BrandLockup />
        <LanguageSelector compact />
        <Link className={styles.login} href="/login?next=%2Ftoday" prefetch={false}>{t("login.signIn")}</Link>
      </header>
      <div className={styles.banner}>
        <div className={styles.hero}>
          <div>
            <h1>{copy.title} <span>{copy.subtitle}</span></h1>
            <p>{copy.intro}</p>
          </div>
          <Relief />
        </div>
      </div>
      <nav className={styles.products} aria-labelledby="product-list">
        <h2 id="product-list">{copy.products}</h2>
        <ul>
          {productDestinations.map(({ id, name, href }) => {
            const Icon = icons[id];
            const contents = <><Icon aria-hidden="true" size={26} /><strong>{name}</strong><span>{copy[id]}</span></>;
            return <li key={id}>{id === "platform"
              ? <Link href={new URL(href).pathname} prefetch={false}>{contents}</Link>
              : <a href={href} rel="noreferrer" referrerPolicy="no-referrer">{contents}</a>}
            </li>;
          })}
        </ul>
      </nav>
      <footer className={styles.footer}><span>Helvetic Lens</span><SectionHelp standalone /></footer>
    </main>
  );
}

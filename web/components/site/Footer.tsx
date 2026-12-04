import { MarkGithubIcon } from "@primer/octicons-react";
import { CADENAS } from "@/lib/defaults";
import { Wordmark } from "./Wordmark";

const CADENA = CADENAS[133];

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-interior">
        <div className="footer-grid">
          <div>
            <Wordmark grande />
            <p className="footer-by">
              by{" "}
              <a href="https://zynexlabs.tech" target="_blank" rel="noopener noreferrer">
                Zynex Labs
              </a>
            </p>
            <p className="texto">
              Infrastructure micro-pools. Auditable mining-reward splitting, verified on-chain. Running on {CADENA.nombre}.
            </p>
          </div>

          <div>
            <div className="eyebrow">Product</div>
            <a href="#pool" className="enlace">Pool setup</a>
            <a href="#reparto" className="enlace">Payout &amp; signing</a>
          </div>

          <div>
            <div className="eyebrow">Links</div>
            <a href={CADENA.explorer} target="_blank" rel="noreferrer" className="enlace">
              Blockscout explorer
            </a>
            <a href="https://github.com/DevJhonnTorres/EAG-hack" target="_blank" rel="noreferrer" className="enlace">
              <MarkGithubIcon size={14} /> GitHub
            </a>
          </div>
        </div>

        <div className="footer-base">HASHPOOL &middot; {CADENA.nombre.toUpperCase()} &middot; TESTNET DEMO</div>
      </div>
    </footer>
  );
}

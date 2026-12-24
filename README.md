# Another Waste Card

Card Lovelace modulare per Home Assistant dedicata alla **raccolta differenziata**, progettata per funzionare automaticamente sopra le entità `calendar.*` generate da **Waste Collection Schedule** (o qualsiasi altro calendario Home Assistant).

## Caratteristiche

- **Zero inserimento manuale delle date**: legge direttamente gli eventi da `calendar.*` (es. `calendar.latina_abc_azienda_beni_comuni_di_latina`).
- **4 viste componibili in un'unica card** (o usabili singolarmente su più card):
  1. `hero` — **Prossimo ritiro** con cassonetti SVG grandi, conto alla rovescia, cambio automatico serale ("Stasera fuori") e guida *"Cosa ci va?"*.
  2. `week` — **Striscia settimanale** con i cassonetti affiancati giorno per giorno.
  3. `grid` — **Griglia di tutte le frazioni** ordinate per urgenza con countdown e regole al click.
  4. `calendar` — **Calendario mensile visuale** con pallini colorati, navigazione mesi (`‹` / `›`) e dettaglio del giorno selezionato.
- **Cassonetti SVG vettoriali** con colori personalizzabili per ogni frazione direttamente dall'**Editor Visuale** di Home Assistant o via YAML.

## Installazione via HACS

1. Apri **HACS → Frontend → ⋮ → Repository personalizzati**.
2. Aggiungi l'URL del repository con categoria **Dashboard** (`Lovelace`).
3. Scarica **Another Waste Card** e ricarica il browser.

## Configurazione YAML (esempio)

```yaml
type: custom:another-waste-card
entity: calendar.latina_abc_azienda_beni_comuni_di_latina
title: Raccolta Differenziata
evening_cutoff: "18:00"
pickup_deadline: "entro le 06:00"
sections:
  - hero
  - week
  - grid
  - calendar
```

### Personalizzare i colori dei cassonetti

Puoi cambiare solo il colore di una o più frazioni senza riscrivere tutto:

```yaml
type: custom:another-waste-card
entity: calendar.latina_abc_azienda_beni_comuni_di_latina
waste_types:
  - match: "Carta"
    color: "#0EA5E9"
  - match: "Plastica"
    color: "#FACC15"
```

Oppure puoi gestire tutte le frazioni, le parole chiave, gli emblemi SVG (`leaf`, `recycle`, `paper`, `bottle`, `trash`, `baby`, `sprout`) e i testi *"Cosa ci va?"* direttamente dall'**Editor Visuale** della card.

## Badge per la barra superiore (`custom:another-waste-badge`)

Lo stesso pacchetto HACS include anche il badge `custom:another-waste-badge` da inserire nella sezione `badges:` in cima alle viste della dashboard (compatibile con lo stile pill/chip di Home Assistant):

```yaml
badges:
  - type: custom:another-waste-badge
    entity: calendar.latina_abc_azienda_beni_comuni_di_latina
    variant: capsule   # capsule | minimal | timeline
    evening_cutoff: "18:00"
    navigation_path: /lovelace/1
```

## Sviluppo locale

```bash
npm install
npm run check
```

# FLOCKING × STRUDEL

Ambiente audiovisivo generativo basato sul modello Boids di Craig Reynolds e su Strudel.

## Stato

Scaffold iniziale: struttura delle cartelle e documentazione architetturale.
Non contiene ancora l'implementazione della simulazione, del rendering o dell'integrazione audio.

## Architettura

- `simulation/`: modello Boids e aggiornamento temporale.
- `analysis/`: estrazione delle metriche collettive, clustering e tracking dei gruppi.
- `visualization/`: rendering Canvas 2D ed effetti visivi.
- `music/`: mapping musicale, stato dei controlli e adattatore Strudel.
- `interface/`: controlli e coordinamento dell'interfaccia.
- `styles/`: fogli di stile.
- `public/assets/samples/`: eventuali campioni audio statici.

## Avvio futuro

Il progetto sarà configurato con Vite e `@strudel/web` durante la fase di implementazione.

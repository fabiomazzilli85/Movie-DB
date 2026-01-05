# Setup Guide - Movie Annotations App

## Requisiti
- Node.js (versione consigliata: 18.x o superiore)
- npm (viene installato con Node.js)

## Configurazione API TMDb

Questa applicazione utilizza l'API di The Movie Database (TMDb) per recuperare i dati dei film.

### Passi per ottenere la chiave API:

1. Vai su [https://www.themoviedb.org/](https://www.themoviedb.org/)
2. Crea un account gratuito se non ne hai già uno
3. Dopo il login, vai su **Impostazioni** → **API**
4. Richiedi una chiave API (è gratuita per uso personale/sviluppo)
5. Copia la tua **API Key (v3 auth)**

### Configurazione nella tua applicazione:

1. Apri il file `src/environments/environment.ts`
2. Trova la riga:
   ```typescript
   tmdbApiKey: 'YOUR_TMDB_API_KEY'
   ```
3. Sostituisci `'YOUR_TMDB_API_KEY'` con la tua chiave API effettiva:
   ```typescript
   tmdbApiKey: 'la_tua_chiave_api_qui'
   ```
4. Se vuoi usare una chiave diversa per la produzione, modifica anche `src/environments/environment.prod.ts`

## Installazione e Avvio

1. Installa le dipendenze:
   ```bash
   npm install
   ```

2. Avvia il server di sviluppo:
   ```bash
   npm start
   ```

3. Apri il browser e vai su [http://localhost:4200](http://localhost:4200)

## Build per Produzione

Per creare una build ottimizzata per la produzione:

```bash
npm run build
```

I file saranno generati nella cartella `dist/`.

## Funzionalità dell'Applicazione

### Ricerca Film
- Cerca film per titolo con debounce automatico (500ms)
- Visualizza risultati con poster, titolo e anno di uscita
- Click su un film per vedere i dettagli completi

### Dettagli Film
- Poster e backdrop del film
- Titolo, anno, durata e valutazione
- Generi
- Trama completa
- Cast principale (primi 10 attori)

### Annotazioni Personali
- Aggiungi annotazioni testuali per ogni film
- Modifica annotazioni esistenti
- Elimina annotazioni
- Le annotazioni sono salvate nel localStorage del browser
- Limite di 5000 caratteri per annotazione
- Visualizzazione data di creazione e modifica

## Tecnologie Utilizzate

- **Angular** (versione moderna con standalone components)
- **TypeScript**
- **RxJS** (per gestione asincrona e debounce)
- **TMDb API** (per dati dei film)
- **localStorage** (per persistenza delle annotazioni)
- **CSS3** (con design responsive)

## Struttura del Progetto

```
src/app/
├── components/
│   ├── search-bar/         # Ricerca e visualizzazione risultati
│   ├── movie-detail/        # Dettagli del film
│   ├── annotation-list/     # Lista annotazioni
│   └── annotation-form/     # Form per nuove annotazioni
├── services/
│   ├── movie-api.ts         # Servizio per chiamate API TMDb
│   └── annotation.ts        # Servizio per gestione localStorage
├── models/
│   ├── movie.model.ts       # Interfacce per dati film
│   └── annotation.model.ts  # Interfacce per annotazioni
└── app.routes.ts            # Configurazione routing
```

## Note Importanti

- **localStorage**: Le annotazioni sono salvate localmente nel browser. Se cancelli i dati del browser, le annotazioni andranno perse.
- **Limite storage**: Il localStorage ha un limite di circa 5MB. L'app impedisce di salvare annotazioni troppo lunghe.
- **Offline**: Senza connessione internet, la ricerca film non funzionerà, ma potrai comunque visualizzare e gestire annotazioni già salvate per film visitati in precedenza.
- **Privacy**: Tutte le annotazioni rimangono sul tuo dispositivo. Nessun dato viene inviato a server esterni.

## Troubleshooting

### Errore "Chiave API non valida"
- Verifica di aver inserito correttamente la chiave API in `src/app/services/movie-api.ts`
- Assicurati che la chiave sia attiva sul sito di TMDb

### Film non trovati
- Controlla la connessione internet
- Verifica che il titolo del film sia corretto
- Prova con titoli in italiano o in inglese

### Annotazioni non salvate
- Controlla che il browser non sia in modalità privata/incognito
- Verifica che i cookie e lo storage locale non siano bloccati
- Assicurati di non aver raggiunto il limite di storage del browser

## Support

Per problemi o domande, consulta la documentazione di:
- [Angular](https://angular.dev/)
- [TMDb API](https://developers.themoviedb.org/3)

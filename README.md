# 🎬 Movie Annotations App

Un'applicazione Angular per cercare film e aggiungere annotazioni personali salvate localmente nel browser.

## 📋 Caratteristiche Principali

- **Ricerca Film**: Cerca film per titolo utilizzando l'API di TMDb
- **Dettagli Completi**: Visualizza informazioni dettagliate su ogni film (poster, trama, cast, valutazione)
- **Annotazioni Personali**: Aggiungi, modifica ed elimina note personali per ogni film
- **Persistenza Locale**: Le annotazioni sono salvate nel localStorage del browser
- **Design Responsive**: Interfaccia ottimizzata per desktop e mobile
- **Gestione Errori**: Feedback chiaro per errori di rete o API

## 🚀 Quick Start

### 1. Ottieni una chiave API TMDb

Prima di iniziare, devi ottenere una chiave API gratuita da TMDb:

1. Vai su [https://www.themoviedb.org/](https://www.themoviedb.org/) e crea un account
2. Vai su Impostazioni → API e richiedi una chiave API
3. Copia la tua **API Key (v3 auth)**

### 2. Configura la chiave API

Apri `src/environments/environment.ts` e sostituisci `YOUR_TMDB_API_KEY` con la tua chiave:

```typescript
tmdbApiKey: 'la_tua_chiave_api_qui'
```

### 3. Installa e Avvia

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm start
```

Apri [http://localhost:4200](http://localhost:4200) nel browser.

## 📖 Documentazione Completa

Per istruzioni dettagliate su configurazione, troubleshooting e struttura del progetto, consulta [SETUP.md](SETUP.md).

---

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.1.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

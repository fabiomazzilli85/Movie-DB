# 📖 Guida all'Utilizzo - Movie Annotations App

## Introduzione

Movie Annotations App è un'applicazione Angular che ti permette di:
- Cercare film utilizzando l'API di TMDb
- Visualizzare dettagli completi dei film
- Aggiungere e gestire annotazioni personali salvate localmente

## Flusso di Utilizzo

### 1. Ricerca Film

Quando avvii l'applicazione, ti troverai nella pagina di ricerca.

**Come cercare un film:**
1. Digita il titolo del film nella barra di ricerca
2. L'applicazione inizierà automaticamente la ricerca dopo 500ms dall'ultimo carattere digitato
3. I risultati appariranno sotto la barra di ricerca

**Caratteristiche della ricerca:**
- Debounce automatico per evitare troppe richieste API
- Visualizzazione di poster, titolo e anno di uscita
- Feedback di caricamento durante la ricerca
- Messaggi di errore chiari in caso di problemi

**Esempio di ricerca:**
```
Cerca: "Inception"
→ Mostra risultati con poster e informazioni base
```

### 2. Visualizzazione Dettagli Film

Dopo aver cliccato su un film dai risultati, verrai portato alla pagina dettagli.

**Informazioni visualizzate:**
- Backdrop image (immagine di sfondo)
- Poster del film
- Titolo completo
- Anno di uscita
- Durata (in ore e minuti)
- Valutazione media (su 10)
- Generi
- Trama completa
- Cast principale (primi 10 attori con foto)

**Navigazione:**
- Usa il pulsante "← Torna alla ricerca" per tornare ai risultati

### 3. Gestione Annotazioni

Nella pagina dettagli di un film, scorrendo in basso troverai la sezione "Le Mie Annotazioni".

#### Aggiungere un'annotazione

1. Trova la sezione "Aggiungi un'annotazione"
2. Scrivi il tuo testo nell'area di testo (max 5000 caratteri)
3. Il contatore dei caratteri ti mostra quanti caratteri hai usato
4. Clicca su "Aggiungi Annotazione"
5. L'annotazione apparirà immediatamente nella lista sotto

**Esempio:**
```
Testo: "Film incredibile! La trama con i sogni dentro i sogni è geniale.
Ho notato che..."

→ Click "Aggiungi Annotazione"
→ L'annotazione viene salvata e appare nella lista
```

#### Modificare un'annotazione

1. Trova l'annotazione che vuoi modificare
2. Clicca sull'icona ✏️ (matita) a destra dell'annotazione
3. Il testo diventerà modificabile in un'area di testo
4. Modifica il testo come desideri
5. Clicca su "Salva" per confermare o "Annulla" per annullare

**Stati dell'annotazione:**
- Visualizzazione: mostra il testo con data di creazione
- Modifica: mostra un'area di testo editabile con pulsanti Salva/Annulla

#### Eliminare un'annotazione

1. Trova l'annotazione che vuoi eliminare
2. Clicca sull'icona 🗑️ (cestino) a destra dell'annotazione
3. Conferma l'eliminazione nel popup di conferma
4. L'annotazione viene rimossa immediatamente

**Attenzione:** L'eliminazione è permanente e non può essere annullata!

### 4. Gestione degli Stati

#### Stato di Caricamento

Quando l'app sta recuperando dati:
- Appare uno spinner animato
- Viene mostrato un messaggio descrittivo (es. "Ricerca in corso...")
- I controlli sono disabilitati durante il caricamento

#### Messaggi di Errore

L'app mostra messaggi di errore chiari in vari scenari:

**Errori di rete:**
```
⚠ Impossibile connettersi al server. Verifica la tua connessione internet.
```

**Errori API:**
```
⚠ Chiave API non valida o mancante.
⚠ Film non trovato.
⚠ Troppi tentativi. Riprova tra qualche minuto.
```

**Errori annotazioni:**
```
⚠ Il testo dell'annotazione non può essere vuoto
⚠ L'annotazione è troppo lunga. Massimo 5000 caratteri.
⚠ Spazio di archiviazione esaurito. Elimina alcune annotazioni.
```

#### Stato Vuoto

Quando non ci sono ancora annotazioni per un film:
```
📝
Nessuna annotazione ancora.
Aggiungi la tua prima annotazione per questo film!
```

## Persistenza dei Dati

### Come funziona il salvataggio

Le annotazioni sono salvate nel **localStorage** del browser con la seguente struttura:

```json
{
  "annotations": {
    "movieId1": [
      {
        "id": "1234567890-abc123",
        "text": "La mia annotazione...",
        "createdAt": "2025-12-02T21:00:00.000Z",
        "updatedAt": "2025-12-02T22:30:00.000Z"
      }
    ]
  },
  "version": "1.0"
}
```

### Caratteristiche della persistenza

✅ **Automatica**: Le annotazioni vengono salvate immediatamente
✅ **Persistente**: Rimangono anche dopo aver chiuso il browser
✅ **Locale**: I dati restano sul tuo dispositivo
✅ **Privata**: Nessun dato viene inviato a server esterni

⚠️ **Limitazioni**:
- localStorage ha un limite di ~5MB
- I dati sono legati al browser e al dispositivo specifici
- Cancellare i dati del browser eliminerà le annotazioni
- Le annotazioni non vengono sincronizzate tra dispositivi

## Best Practices

### Per una migliore esperienza

1. **Annotazioni concise**: Scrivi annotazioni brevi e mirate
2. **Backup manuale**: Considera di copiare le annotazioni importanti altrove
3. **Pulizia periodica**: Elimina annotazioni non più necessarie per liberare spazio
4. **Connessione stabile**: Assicurati di avere una buona connessione per la ricerca film

### Suggerimenti per le annotazioni

**Buone annotazioni:**
- "Scene preferita: il combattimento nel corridoio girevole"
- "Da rivedere per capire meglio il finale"
- "Ottima colonna sonora di Hans Zimmer"

**Annotazioni da evitare:**
- Annotazioni troppo lunghe con interi riassunti
- Informazioni già disponibili nei dettagli del film
- Spoiler senza contesto

## Risoluzione Problemi Comuni

### La ricerca non funziona

**Problema**: Digito un titolo ma non appare nulla

**Soluzioni**:
1. Verifica la connessione internet
2. Controlla che la chiave API sia configurata correttamente
3. Aspetta 500ms dopo aver finito di digitare
4. Prova con un titolo più comune (es. "Matrix" invece di titoli oscuri)

### Le annotazioni non vengono salvate

**Problema**: Aggiungo un'annotazione ma scompare al refresh

**Soluzioni**:
1. Verifica di non essere in modalità navigazione privata
2. Controlla che il browser permetta l'uso di localStorage
3. Verifica di non aver raggiunto il limite di storage
4. Controlla che l'annotazione non sia vuota

### Errore "Spazio di archiviazione esaurito"

**Problema**: Non riesco ad aggiungere nuove annotazioni

**Soluzioni**:
1. Elimina annotazioni vecchie o non più necessarie
2. Riduci la lunghezza delle annotazioni
3. Svuota la cache del browser (attenzione: perderai tutte le annotazioni!)

### Film non trovato

**Problema**: Cerco un film ma non appare nei risultati

**Possibili cause**:
1. Il titolo potrebbe essere scritto in modo diverso
2. Il film potrebbe non essere nel database di TMDb
3. Prova con il titolo originale in inglese
4. Verifica che il titolo sia corretto

## Funzionalità Avanzate

### Ricerca multilingua

L'API è configurata per cercare in italiano (it-IT), ma puoi provare anche titoli in inglese:
- "Il Cavaliere Oscuro" → funziona
- "The Dark Knight" → funziona anche

### Formattazione delle annotazioni

Il testo delle annotazioni:
- Preserva gli a capo
- Mantiene la formattazione base
- Supporta caratteri speciali e emoji 🎬📝

## Scorciatoie da Tastiera

Al momento l'app non ha scorciatoie da tastiera dedicate, ma:
- `Tab` naviga tra i campi
- `Enter` nel form annotazioni invia il form
- `Esc` nella ricerca potrebbe pulire il campo (browser-dependent)

## Privacy e Sicurezza

### Cosa viene salvato localmente

- Le tue annotazioni personali
- Gli ID dei film per cui hai annotazioni
- Date di creazione e modifica delle annotazioni

### Cosa NON viene salvato

- Dettagli completi dei film (vengono recuperati ogni volta)
- La tua chiave API (è nel codice sorgente)
- Cronologia di ricerca
- Preferenze utente

### Sicurezza

- Nessun dato viene inviato a server di terze parti (eccetto TMDb per i film)
- Le annotazioni rimangono sul tuo dispositivo
- Non viene effettuato alcun tracking
- Nessun cookie di terze parti

## Supporto Browser

L'applicazione è testata e funzionante su:
- ✅ Chrome/Edge (versioni recenti)
- ✅ Firefox (versioni recenti)
- ✅ Safari (versioni recenti)
- ✅ Mobile browsers (Chrome, Safari iOS)

**Requisiti minimi:**
- JavaScript abilitato
- localStorage disponibile
- CSS Grid e Flexbox support
- ES6+ support

---

**Buon divertimento con Movie Annotations App!** 🎬🍿

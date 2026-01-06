# Guida al Deployment - Task Manager

Questa guida ti aiuterà a pubblicare l'applicazione Task Manager su internet usando **Railway** (per backend + database) e **Vercel** (per frontend).

## Prerequisiti

1. Account GitHub (gratuito)
2. Account Railway (gratuito) - https://railway.app
3. Account Vercel (gratuito) - https://vercel.com

## Passo 1: Preparazione del Repository Git

### 1.1 Crea un repository su GitHub

1. Vai su https://github.com/new
2. Crea un nuovo repository (es. "task-manager")
3. Non aggiungere README, .gitignore o licenza (li abbiamo già)

### 1.2 Publica il codice su GitHub

Apri il terminale nella cartella del progetto ed esegui:

```bash
cd /Users/SIL/Documents/Screen\ Studio\ Presets/task-manager

# Aggiungi tutti i file
git add .

# Crea il primo commit
git commit -m "Initial commit: Task Manager application"

# Collega il repository remoto (sostituisci YOUR_USERNAME con il tuo username GitHub)
git remote add origin https://github.com/YOUR_USERNAME/task-manager.git

# Publica su GitHub
git branch -M main
git push -u origin main
```

## Passo 2: Deploy del Backend su Railway

### 2.1 Setup MongoDB su Railway

1. Vai su https://railway.app
2. Clicca su "Start a New Project"
3. Seleziona "Deploy MongoDB"
4. Aspetta che il database sia pronto
5. Vai su "Variables" e copia il valore di `MONGO_URL` (lo userai dopo)

### 2.2 Deploy Backend

1. Nella stessa dashboard Railway, clicca su "+ New"
2. Seleziona "GitHub Repo"
3. Autorizza Railway ad accedere ai tuoi repository
4. Seleziona il repository "task-manager"
5. Railway chiederà quale cartella usare: seleziona **backend**
6. Vai su "Settings" → "Root Directory" e imposta: `backend`

### 2.3 Configura le Variabili d'Ambiente

1. Vai su "Variables" nel servizio backend
2. Aggiungi queste variabili:

```
PORT=5001
MONGODB_URI=<incolla qui il MONGO_URL copiato prima>
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
NODE_ENV=production
```

3. Railway riavvierà automaticamente il backend

### 2.4 Ottieni l'URL del Backend

1. Vai su "Settings" → "Networking"
2. Clicca su "Generate Domain"
3. Copia l'URL generato (es. `https://task-manager-backend-production.up.railway.app`)
4. **IMPORTANTE**: Salva questo URL, lo userai per il frontend!

### 2.5 Aggiungi FRONTEND_URL al Backend

1. Torna su "Variables" nel servizio backend
2. Aggiungi una nuova variabile (la aggiornerai dopo aver deployato il frontend):

```
FRONTEND_URL=https://task-manager.vercel.app
```

(Sostituirai questo URL con quello reale di Vercel dopo)

## Passo 3: Deploy del Frontend su Vercel

### 3.1 Deploy su Vercel

1. Vai su https://vercel.com
2. Clicca su "Add New..." → "Project"
3. Importa il repository GitHub "task-manager"
4. Configura il progetto:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### 3.2 Configura le Variabili d'Ambiente

Prima di deployare, clicca su "Environment Variables" e aggiungi:

```
VITE_API_URL=<incolla qui l'URL del backend Railway>
```

Esempio:
```
VITE_API_URL=https://task-manager-backend-production.up.railway.app
```

### 3.3 Deploy

1. Clicca su "Deploy"
2. Aspetta che il deploy finisca (circa 1-2 minuti)
3. Vercel ti darà un URL (es. `https://task-manager-abc123.vercel.app`)

### 3.4 Aggiorna FRONTEND_URL su Railway

1. Torna su Railway
2. Vai al servizio backend → "Variables"
3. Modifica `FRONTEND_URL` con l'URL reale di Vercel
4. Esempio: `FRONTEND_URL=https://task-manager-abc123.vercel.app`

## Passo 4: Test dell'Applicazione

1. Apri l'URL di Vercel nel browser
2. Prova a:
   - Registrare un nuovo account
   - Fare login
   - Creare task
   - Modificare e eliminare task

## Riepilogo URL e Credenziali

### Railway (Backend + Database)
- **Backend URL**: https://[il-tuo-progetto].up.railway.app
- **MongoDB**: gestito automaticamente da Railway

### Vercel (Frontend)
- **App URL**: https://[il-tuo-progetto].vercel.app

## Aggiornamenti Futuri

### Per aggiornare il backend:
```bash
# Fai le modifiche al codice
git add .
git commit -m "Descrizione delle modifiche"
git push

# Railway rifarà automaticamente il deploy!
```

### Per aggiornare il frontend:
```bash
# Fai le modifiche al codice
git add .
git commit -m "Descrizione delle modifiche"
git push

# Vercel rifarà automaticamente il deploy!
```

## Troubleshooting

### Il frontend non si connette al backend
- Verifica che `VITE_API_URL` su Vercel punti all'URL corretto del backend Railway
- Verifica che `FRONTEND_URL` su Railway punti all'URL corretto del frontend Vercel
- Controlla i log su Railway per vedere se ci sono errori

### Errore di connessione MongoDB
- Verifica che `MONGODB_URI` su Railway sia corretto
- Controlla che il servizio MongoDB su Railway sia attivo

### L'app non si carica
- Controlla i log su Vercel (Dashboard → Deployments → Seleziona deployment → View Function Logs)
- Controlla i log su Railway (Dashboard → Servizio → Logs)

## Costi

- **Railway**: Piano gratuito con $5 di credito al mese (sufficiente per piccoli progetti)
- **Vercel**: Piano gratuito generoso per progetti personali
- **Totale**: GRATIS per uso personale/portfolio!

## Domini Personalizzati (Opzionale)

### Su Vercel:
1. Vai su Settings → Domains
2. Aggiungi il tuo dominio personalizzato
3. Segui le istruzioni per configurare il DNS

### Su Railway:
1. Vai su Settings → Networking → Custom Domain
2. Aggiungi il tuo dominio
3. Configura i record DNS come indicato

## Sicurezza in Produzione

⚠️ **IMPORTANTE**: Prima di usare l'app in produzione:

1. Cambia `JWT_SECRET` con una stringa casuale sicura (almeno 32 caratteri)
2. Non condividere mai le variabili d'ambiente
3. Abilita HTTPS (già abilitato su Railway e Vercel)
4. Considera di aggiungere rate limiting per le API

## Supporto

- **Railway**: https://docs.railway.app
- **Vercel**: https://vercel.com/docs
- **MongoDB**: https://docs.mongodb.com

Buon deploy! 🚀

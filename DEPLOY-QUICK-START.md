# 🚀 Deploy Rapido - 5 Minuti

## Passo 1: GitHub (1 minuto)

```bash
# Crea un nuovo repository su https://github.com/new
# Poi esegui questi comandi:

cd /Users/SIL/Documents/Screen\ Studio\ Presets/task-manager

# Sostituisci YOUR_USERNAME con il tuo username GitHub
git remote add origin https://github.com/YOUR_USERNAME/task-manager.git
git branch -M main
git push -u origin main
```

## Passo 2: Railway - Backend + Database (2 minuti)

1. Vai su https://railway.app
2. "Start a New Project" → "Deploy MongoDB"
3. Copia il `MONGO_URL`
4. "+ New" → "GitHub Repo" → seleziona "task-manager"
5. Settings → Root Directory: `backend`
6. Variables → Aggiungi:
   ```
   PORT=5001
   MONGODB_URI=<il MONGO_URL copiato>
   JWT_SECRET=cambia_questa_stringa_segreta_12345
   NODE_ENV=production
   FRONTEND_URL=https://task-manager.vercel.app
   ```
7. Settings → Generate Domain
8. **Copia l'URL del backend** (es. https://xxx.up.railway.app)

## Passo 3: Vercel - Frontend (2 minuti)

1. Vai su https://vercel.com
2. "Add New..." → "Project"
3. Seleziona il repository "task-manager"
4. Configura:
   - Framework: **Vite**
   - Root Directory: **frontend**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Environment Variables:
   ```
   VITE_API_URL=<URL del backend Railway>
   ```
6. "Deploy"
7. **Copia l'URL di Vercel**

## Passo 4: Aggiorna FRONTEND_URL su Railway

1. Torna su Railway → Backend → Variables
2. Modifica `FRONTEND_URL` con l'URL reale di Vercel
3. Fatto! 🎉

## Test

Apri l'URL di Vercel e testa l'app!

## Aggiornamenti

Ogni volta che fai `git push`, Railway e Vercel aggiornano automaticamente l'app!

```bash
git add .
git commit -m "Le mie modifiche"
git push
```

---

**Hai problemi?** Leggi `DEPLOYMENT.md` per la guida completa.

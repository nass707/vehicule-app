# Atelier NestJS — Architecture Véhicule

Projet pédagogique illustrant l'architecture modulaire de NestJS et la communication entre modules via l'injection de dépendances (DI).

## Analogie du véhicule

| Module | Rôle |
|--------|------|
| **MoteurModule** | Moteur du véhicule — élément central qui alimente le générateur |
| **GenerateurModule** | Alternateur — produit l'électricité à partir de la force mécanique du moteur |
| **PhareModule** | Phares — consomment l'électricité du générateur |
| **AudioModule** | Système audio — consomme l'électricité du générateur |
| **VehiculeModule** | Orchestrateur — coordonne tous les modules |

## Architecture et communication

```
MoteurModule (@Global)
    └── MoteurService → MoteurRepository
            │
            ▼ (force mécanique)
GenerateurModule (exports GenerateurService)
    └── GenerateurService → GenerateurRepository
            │
            ├──────────────────┐
            ▼                  ▼
    PhareModule          AudioModule
    └── PhareService     └── AudioService
            │                  │
            └────────┬─────────┘
                     ▼
              VehiculeModule
              └── VehiculeService → VehiculeRepository
```

### Visibilité des services

1. **Niveau module** — chaque module enregistre et exporte ses `providers` (`exports`).
2. **Entre modules** — les modules consommateurs importent le module exporteur (`imports: [GenerateurModule]`).
3. **Application entière** — `MoteurModule` est marqué `@Global()` pour rendre `MoteurService` disponible partout.

## Démarrage

```bash
cd vehicule-app
npm install
npm run start:dev
```

L'application écoute sur `http://localhost:3000`.

## Endpoints API

| Méthode | Route | Description |
|---------|-------|-------------|
| `POST` | `/moteur/start` | Démarre le moteur |
| `GET` | `/moteur/status` | Statut du moteur |
| `POST` | `/generateur/power` | Génère de l'électricité (moteur requis) |
| `POST` | `/phare/on` | Allume les phares (générateur requis) |
| `GET` | `/phare/status` | Statut des phares |
| `POST` | `/audio/play` | Joue de la musique (générateur requis) |
| `GET` | `/audio/status` | Statut du système audio |
| `POST` | `/vehicule/operate` | Orchestre le fonctionnement complet |

## Exemple d'utilisation

```bash
# Démarrer le moteur
curl -X POST http://localhost:3000/moteur/start

# Générer de l'électricité
curl -X POST http://localhost:3000/generateur/power

# Allumer les phares
curl -X POST http://localhost:3000/phare/on

# Jouer de la musique
curl -X POST http://localhost:3000/audio/play

# Ou tout orchestrer en une seule requête
curl -X POST http://localhost:3000/vehicule/operate
```

## Structure du projet

```
src/
├── moteur/
│   ├── moteur.module.ts
│   ├── moteur.controller.ts
│   ├── moteur.service.ts
│   └── moteur.repository.ts
├── generateur/
│   ├── generateur.module.ts
│   ├── generateur.controller.ts
│   ├── generateur.service.ts
│   └── generateur.repository.ts
├── phare/
│   ├── phare.module.ts
│   ├── phare.controller.ts
│   ├── phare.service.ts
│   └── phare.repository.ts
├── audio/
│   ├── audio.module.ts
│   ├── audio.controller.ts
│   ├── audio.service.ts
│   └── audio.repository.ts
├── vehicule/
│   ├── vehicule.module.ts
│   ├── vehicule.controller.ts
│   ├── vehicule.service.ts
│   └── vehicule.repository.ts
├── app.module.ts
└── main.ts
```

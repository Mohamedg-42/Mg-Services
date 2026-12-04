# MG SERVICES — site vitrine

Site React + TypeScript + Vite, en français, responsive et pré-rendu pour que le HTML initial contienne les sections essentielles.

## Lancer et vérifier

- `pnpm install`
- `pnpm dev` pour le développement
- `pnpm typecheck` pour les types
- `pnpm build` pour générer le site statique dans `dist/`

## Personnalisation avant publication

1. Dans `src/data.ts`, renseigner les vrais champs `phone`, `whatsapp`, `email`, `address` et `openingHours`. Tant que ces valeurs sont vides, les liens d’appel, WhatsApp et la carte restent inactifs ou masqués ; le formulaire indique qu’il ne peut pas adresser la demande. Après ajout de l’adresse e-mail, le formulaire ouvre un brouillon dans l’application e-mail du visiteur (il n’y a pas de serveur d’envoi ni de stockage).
2. Remplacer les fichiers de démonstration dans `public/images/` par des photos d’entreprise dûment autorisées. Les photos actuelles sont étiquetées comme illustratives, et la section avant/après réserve ses emplacements aux réalisations réelles.
3. Configurer le domaine public avant d’ajouter une URL canonique ou une image de partage SEO ; aucun domaine n’est supposé ici.

Les origines des photos temporaires sont consignées dans `public/images/IMAGE-CREDITS.md`.

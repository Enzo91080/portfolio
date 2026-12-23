# API

Aucun changement d'API pour la refonte. Documenté pour référence.

## Contact

### `POST /contact`

- Payload: `contactMessageSchema` (`@portfolio/contracts`) — `name` 2–120, `email` ≤ 254 et valide, `message` 10–5000, `locale` fr|en, `website` honeypot (doit être vide).
- Réponse: `201` `{ id, createdAt }`.
- Validation: `ZodValidationPipe`, erreurs renvoyées en codes (`required`, `too_short`, `too_long`, `invalid_email`) traduits par le client.
- Erreurs: `400` validation, `429` throttling, `5xx` → message d'échec avec email direct côté UI.
- Permissions: public, 5 requêtes / minute / client.
- Pagination / filtres: sans objet.

## Health

### `GET /health`

Inchangé.

## Versionnage

Aucun (API privée, un seul client).

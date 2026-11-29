# ESPERAR Cyprus — Αναφορά έκδοσης CMS — 29/11/2026

## Παραδοτέο
Προστέθηκε εσωτερικό CMS στο dashboard για το μητρώο περιεχομένου της Κύπρου.

## Λειτουργίες
- SQLite table `content_records`.
- Αρχική εισαγωγή των 136 εγγραφών από `data-registry.json`, μόνο όταν ο πίνακας είναι κενός.
- Προστατευμένα endpoints `GET/POST/PATCH /api/admin/content`.
- Αναζήτηση, φίλτρα, δημιουργία και επεξεργασία εγγραφών.
- Αποθήκευση μεταφράσεων ανά γλώσσα για τις 19 υποστηριζόμενες γλώσσες.
- Εσωτερικές καταστάσεις `draft`, `reviewed`, `archived`.
- Καταγραφή ενεργειών CMS στο admin audit trail.
- Όρια μήκους, slug validation, κατηγορίες allowlist και έλεγχος HTTP(S) στα source URLs.

## Έλεγχοι που ολοκληρώθηκαν
- `node --check server/src/server.js`: PASS.
- `node --check dashboard.js`: PASS.
- `node validate-languages.js`: PASS — 19 γλώσσες.
- `node validate-registry.js`: PASS — 136 εγγραφές, χωρίς διπλά IDs.
- `node validate-release.js`: PASS — προστασία endpoints και παρουσία CMS.
- SQLite schema/seed/translation/status round-trip test με Python sqlite3: PASS.
- ZIP integrity test: PASS.

## Έλεγχοι που δεν έγιναν
- Δεν έγινε end-to-end HTTP test με Express, επειδή οι npm dependencies δεν είναι εγκατεστημένες στο περιβάλλον δημιουργίας.
- Δεν έγινε οπτικός έλεγχος σε πραγματικές συσκευές/browser.
- Δεν έγινε security penetration test.

## Περιορισμοί
- Οι αλλαγές CMS αποθηκεύονται στη βάση SQLite και δεν γράφονται πίσω στα JSON/CSV.
- Δεν συγχρονίζονται ακόμη με τη δημόσια ιστοσελίδα, η οποία χρησιμοποιεί στατικά αρχεία.
- Δεν υπάρχει ιστορικό εκδόσεων/rollback, δεύτερος εγκριτής ή μαζική εισαγωγή μεταφράσεων.
- Η κατάσταση `reviewed` είναι εσωτερική συντακτική ένδειξη και όχι επίσημη πιστοποίηση.
- Δεν ενεργοποιήθηκαν κρατήσεις, πληρωμές ή email.

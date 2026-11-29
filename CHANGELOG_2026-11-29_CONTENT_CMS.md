# Changelog — CMS περιεχομένου — 29/11/2026

- Προστέθηκε `content_records` SQLite table.
- Προστέθηκε ασφαλής αρχική εισαγωγή του μητρώου 136 εγγραφών από το `data-registry.json` σε κενή βάση.
- Προστέθηκαν protected endpoints `GET/POST/PATCH /api/admin/content`.
- Προστέθηκαν όρια μήκους, slug validation, επιτρεπόμενες κατηγορίες, HTTP(S) validation για source URLs και validation γλωσσών.
- Προστέθηκε dashboard CMS για αναζήτηση, φίλτρα, δημιουργία, επεξεργασία, status και μεταφράσεις 19 γλωσσών.
- Καταγράφονται οι ενέργειες δημιουργίας/ενημέρωσης στο admin audit.
- Δεν προστέθηκε αυτόματη δημόσια δημοσίευση ή συγχρονισμός προς τα στατικά αρχεία.

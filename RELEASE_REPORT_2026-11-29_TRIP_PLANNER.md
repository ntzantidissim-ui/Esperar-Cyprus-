# Αναφορά έκδοσης — Trip Planner

## Παραδοτέο
Νέα σελίδα σχεδιασμού ταξιδιού 1–14 ημερών, φίλτρα επαρχίας/ενδιαφερόντων/ρυθμού, ημερήσιες προτάσεις, links πηγών, αναζήτηση σε χάρτη, εκτύπωση και χάρτης Leaflet/OpenStreetMap κατόπιν ενέργειας χρήστη.

## Τεχνικά
- `data-registry.json` fallback + `/api/public/content` published CMS overlay.
- Hidden IDs αφαιρούνται από το fallback.
- Συντεταγμένες και οδηγίες διαδρομής εμφανίζονται μόνο με verified status, valid coordinate source HTTPS and verification date.
- Public content endpoint εκθέτει coordinate source URL/date μαζί με verified coordinates.
- CSP επιτρέπει Leaflet από unpkg και OSM tile images.
- Βασικά labels διαθέσιμα σε 19 γλώσσες.

## Περιορισμοί
- Στην επόμενη ενημέρωση προστέθηκαν 9 verified συντεταγμένες από επίσημες πηγές· 135/144 εγγραφές παραμένουν χωρίς δημόσιο pin.
- Η ομαδοποίηση είναι heuristic, όχι route optimization.
- Δεν έγινε πραγματικό browser/API/production test.
- Δεν υπάρχουν live opening hours, traffic, booking availability ή payments.


## Γεωχωρική ενημέρωση — 29/11/2026
- Ενσωματώθηκαν 9 επαληθευμένα σημεία στο `data-registry.json`, με πηγή HTTPS, ημερομηνία και σημείωση ακρίβειας.
- Οι πηγές είναι Visit Cyprus και UNESCO World Heritage Centre.
- Τα pins Avakas Gorge και Kourion Beach περιγράφουν αντίστοιχα την αφετηρία μονοπατιού και την παραλία, όχι το σύνολο του φαραγγιού ή τον αρχαιολογικό χώρο.
- Η κατάσταση του γεωχωρικού validator είναι PASS. Δεν έγινε ακόμη χειροκίνητος οπτικός έλεγχος σε πραγματικό browser ή επιτόπια επιθεώρηση.

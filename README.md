# Portfolio — React + Vite + Tailwind v4 + Motion + Firebase

## Ishga tushirish
    npm install
    cp .env.example .env     # Firebase qiymatlarini kiriting
    npm run dev

## Firebase sozlash
1. console.firebase.google.com → yangi project → **Add app → Web** → config qiymatlarini `.env` ga yozing.
2. **Authentication → Sign-in method → Email/Password** ni yoqing.
3. **Authentication → Users → Add user** — o'zingizning email/parolingiz. UID ni nusxalang.
4. **Firestore Database → Create database**.
5. **Rules** bo'limiga `firestore.rules` ichidagini qo'ying, `SIZNING_UID` ni o'zingiznikiga almashtiring → Publish.
6. Admin panelda birinchi marta **Saqlash** bosing — `portfolio/main` hujjati yaratiladi.

## Admin panel
`/admin` manziliga o'ting (masalan http://localhost:5173/admin), yoki saytning eng pastidagi ko'rinmas "·" nuqtani bosing.

## Deploy
    npm run build
    npx firebase-tools deploy      # yoki dist/ ni Vercel/Netlify'ga yuklang (SPA rewrite kerak)

## Tuzilma
    src/
      firebase/      config, Firestore xizmati
      context/       reducer + DataProvider
      hooks/         useAuth, useTyping, useCounter
      components/
        common/      Reveal, Tag, Terminal, SectionHeading, CursorGlow
        home/        Navbar, Hero, Stats, TechStack, Projects, ...
        admin/       LoginForm, AdminHeader, AdminTabs, ListEditor, ProfileEditor, adminConfig
      pages/         Home, Admin

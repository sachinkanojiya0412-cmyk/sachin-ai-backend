SACHIN AI Backend (online AI + web search + image URL analysis)

1. Is folder ko Node.js 20+ environment mein deploy karein.
2. `npm install` chalayein.
3. `.env.example` ko `.env` banayein aur OPENAI_API_KEY server environment mein set karein.
4. `npm start` chalayein.
5. HTTPS public URL par `/health` check karein.
6. Android app ke `MainActivity.kt` mein BACKEND_URL ko apne HTTPS URL se replace karein.

SECURITY:
- API key kabhi Android app, APK, GitHub, chat, ya public code mein na rakhein.
- API key sirf server environment variable mein rakhein.
- Public deployment se pehle user authentication, request limits, abuse protection, HTTPS, and usage caps add karein.
- This sample is a starter backend, not a production-secured public service.

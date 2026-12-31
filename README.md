![alt text](image.png)# Лабораторна робота №2 — Козар Дмитро Мар'янович (КБ-21з)

## Структура

```
lab_2_kozar/
├── index.html                 ← Частина 1: HTML-резюме
├── img/                       ← сюди поклади photo.svg і favicon.svg
├── lab_2_react/               ← Частина 2: React-версія
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       └── components/
│           ├── Header.jsx
│           ├── About.jsx
│           ├── Experience.jsx
│           ├── Job.jsx
│           ├── Education.jsx
│           ├── Skills.jsx
│           ├── Contacts.jsx
│           └── Footer.jsx
└── README.md
```

## Як запустити React

```bash
cd lab_2_react
npm create vite@latest . -- --template react   # якщо потрібно
npm install
npm run dev
```

## Git

```bash
cd lab_2_kozar
git init
git add .
git commit -m "Initial commit of CV structure"
# після React:
git add .
git commit -m "Recreated CV using React components"
```

# Valezinho – Protótipo Z-ON Conta Digital

Protótipo interativo do fluxo **Valezinho** da Z-ON Conta Digital, feito em React + Vite.

## Telas implementadas

| # | Tela | Descrição |
|---|------|-----------|
| 1 | Home Bank | Tela inicial com saldo, atalhos e transações |
| 2 | Empréstimos | Lista de produtos (Valezinho e FGTS) |
| 3 | Valezinho Intro | Splash de apresentação do produto |
| 4 | Grupo Zonta | Seleção da empresa do colaborador |
| 5 | Termos | Termo de consentimento (sem/com aceite) |
| 6 | Escolha o Valor | Slider para selecionar o valor |
| 7 | Resumo da Proposta | Detalhes, taxas e confirmação |
| 8 | Aguardando | Tela de análise de elegibilidade |
| 9 | Aprovado | Assinatura e confirmação final |

## Como rodar localmente

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em desenvolvimento
npm run dev

# 3. Abrir no navegador
# http://localhost:5173
```

## Como subir no GitHub

```bash
# 1. Criar repositório em https://github.com/new

# 2. Inicializar git no projeto
git init
git add .
git commit -m "feat: protótipo Valezinho - Z-ON Conta Digital"

# 3. Conectar ao GitHub (substituir pela sua URL)
git remote add origin https://github.com/SEU_USUARIO/valezinho-prototype.git
git branch -M main
git push -u origin main
```

## Como publicar online (GitHub Pages ou Vercel)

### Vercel (mais fácil)
1. Acesse https://vercel.com
2. Importe seu repositório do GitHub
3. Deploy automático ✅

### GitHub Pages
```bash
npm run build
# Suba a pasta `dist` como GitHub Pages
```

## Tecnologias
- **React 18** – Interface
- **Vite** – Build tool
- **CSS puro** – Sem frameworks externos
- **Fontes**: Montserrat (Google Fonts)

## Design
Design original no Figma: [Valezinho](https://www.figma.com/design/YkiF2MVMTtaikvNn4XPDtg/Valezinho)

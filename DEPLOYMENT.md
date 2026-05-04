# 📦 Guia de Deployment - Projects IT

## 1️⃣ Deploy no Vercel (Automático via GitHub)

### Pré-requisitos
- ✅ Repositório no GitHub
- ✅ Conta no Vercel (gratuita em https://vercel.com)

### Passo 1: Conectar GitHub ao Vercel

1. Acesse https://vercel.com
2. Clique em "Continue with GitHub"
3. Autorize o Vercel a acessar seus repositórios
4. Selecione o repositório `RBCONCEICAO/app-financeiro`
5. Configure as seguintes opções:
   - **Framework**: Static (ou Static Site)
   - **Root Directory**: ./Projects_IT (deixe em branco)
   - **Build Command**: (deixe vazio)
   - **Output Directory**: (deixe vazio)

### Passo 2: Configurar Deploy Automático

- ✅ O Vercel fará deploy automaticamente a cada push para a branch `main`
- ✅ Você receberá uma URL do Vercel (ex: `projects-it.vercel.app`)
- ✅ Cada commit gera uma nova versão em produção

### Passo 3: Acessar seu Site

Após o deploy bem-sucedido:
- URL de Produção: `https://seu-dominio.vercel.app`
- URL de Preview: Gerada automaticamente para cada Pull Request

---

## 2️⃣ Configurações Avançadas

### Variáveis de Ambiente
Se precisar de variáveis de ambiente, crie um arquivo `.env.local`:

```env
VITE_API_URL=https://api.example.com
VITE_APP_NAME=Projects IT
```

### Domínio Personalizado
1. No Vercel, vá para "Settings" → "Domains"
2. Adicione seu domínio personalizado
3. Configure os DNS records conforme indicado

### Redirecionamentos
Edite `vercel.json` para adicionar redirecionamentos:

```json
"redirects": [
  {
    "source": "/old-page",
    "destination": "/new-page",
    "permanent": true
  }
]
```

---

## 3️⃣ Monitoramento e Análise

### Vercel Analytics
- Ative em "Settings" → "Analytics"
- Acompanhe performance, tráfego e erros em tempo real

### Web Vitals
O Projects_IT é otimizado para:
- ✅ Largest Contentful Paint (LCP)
- ✅ First Input Delay (FID)
- ✅ Cumulative Layout Shift (CLS)

---

## 4️⃣ Troubleshooting

### Erro: "Deploy falhou"
- Verifique se o arquivo `index.html` existe na raiz
- Confirme que não há erros de sintaxe em JavaScript/CSS

### Erro: "Página em branco"
- Abra o DevTools (F12) e verifique o Console
- Verifique o caminho dos assets (CSS, JS)

### Erro: "Timeout de deployment"
- Verifique o tamanho dos arquivos
- Comprima imagens se houver muitas

---

## 5️⃣ Próximos Passos

- [ ] Conectar ao Vercel
- [ ] Fazer primeiro deployment
- [ ] Testar site em produção
- [ ] Configurar domínio personalizado (opcional)
- [ ] Ativar Analytics
- [ ] Monitorar performance

---

**Precisa de ajuda?**
- Docs Vercel: https://vercel.com/docs
- Support: https://vercel.com/support
- GitHub Issues: https://github.com/RBCONCEICAO/app-financeiro/issues

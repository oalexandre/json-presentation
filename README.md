# 🎯 Presentation Tool

> Aquela gambiarra que eu fiz pra não usar PowerPoint e acabou virando minha ferramenta oficial de apresentações

🎮 **[Veja funcionando: apresentacao.oalexandre.com.br](https://apresentacao.oalexandre.com.br)**

---

## 🤷 Como isso aconteceu?

Basicamente eu estava de saco cheio de ficar arrastando caixinhas no PowerPoint, então pensei: "por que não editar um JSON e deixar o CSS fazer o trabalho sujo?". Funcionou. Tipo... funcionou mesmo.

**O que tem aqui:**
- 🎨 Uns gradientes bonitos que copiei da internet
- 📝 Editor JSON embutido (porque abrir arquivo é esforço demais)
- ⌨️ Navegação só por teclado (travei o scroll do mouse de propósito)
- ⏱️ Timer que eu nunca uso mas tá lá
- 📱 Responsivo (testei no celular uma vez, pareceu ok)
- 🎭 5 tipos de slide (na real uso só 2)
- 🔧 Sistema de modal que adicionei às 3 da manhã
- 💾 Botão de download porque ctrl+s é complicado

---

## 🚀 Rodando essa bagaça

```bash
npm install
npm run dev
```

Acesse **http://localhost:3000** e reze pra funcionar

---

## 📝 Como usar (a parte mais fácil)

### Opção 1: Copiar um exemplo pronto

```bash
cd public/data

# Tutorial completo (se você tiver paciência)
cp slides-tutorial.json slides.json

# Começar do zero (boa sorte)
cp slides-exemplo-vazio.json slides.json

# Minha apresentação "Bugando a Carreira"
cp slides-apresentacao-meetup-codecon.json slides.json
```

### Opção 2: Editar direto no navegador (recomendado)

1. Abra http://localhost:3000
2. Passa o mouse no **canto inferior esquerdo**
3. Clica no **{ }** que aparece
4. Edita o JSON (cuidado com vírgulas!)
5. **💾 Salvar** = atualiza na hora
6. **📥 Download** = baixa o arquivo

**Dica**: Se der erro, provavelmente é vírgula sobrando. JSON é chato assim.

---

## 🎮 Controles

| Tecla | O que faz |
|-------|-----------|
| **▶️ Play** | Começa a apresentação (e o timer que ninguém olha) |
| **↓ / → / Espaço** | Próximo slide |
| **↑ / ←** | Slide anterior |
| **Home** | Vai pro começo |
| **End** | Pula pro final |
| **ESC** | Fecha modal |

**Ícones escondidos:**
- **i** laranja no canto: Informações extras (quando tem)
- **{ }** no canto: Editar JSON

---

## 🎨 Tipos de Slide (com exemplos que funcionam)

### 1. Cover - Aquela capa bonita

```json
{
  "type": "cover",
  "title": "Minha Apresentação Massa",
  "subtitle": "Subtítulo qualquer",
  "hook": "Frase de efeito aqui",
  "author": "Seu Nome | O que você faz"
}
```

### 2. Content - O que você vai usar 90% do tempo

```json
{
  "type": "content",
  "year": "2024",
  "title": "Título do Slide",
  "subtitle": "Subtítulo opcional",
  "backgroundImage": "https://images.unsplash.com/photo-qualquercoisa",
  "bullets": [
    "Primeiro ponto",
    "Segundo ponto",
    "Terceiro ponto"
  ],
  "badges": [
    {"text": "Python", "class": "badge-language"},
    {"text": "React", "class": "badge-framework"}
  ],
  "hook": "Alguma reflexão profunda",
  "insightBox": {
    "title": "// Insights",
    "items": ["Insight 1", "Insight 2"]
  },
  "modal": {
    "icon": "💡",
    "title": "Detalhes",
    "description": "Texto longo que não cabe no slide"
  }
}
```

### 3. Tools Summary - Grid de tecnologias

```json
{
  "type": "tools-summary",
  "year": "2025",
  "title": "Ferramentas que eu mexo",
  "tools": [
    {"text": "🐍 Python", "class": "fundamentals"},
    {"text": "⚛️ React", "class": "collaboration"}
  ]
}
```

### 4. Closing - Encerramento

```json
{
  "type": "closing",
  "title": "Valeu!",
  "subtitle": "Foi isso aí",
  "bullets": ["Algum resumo", "Se quiser"]
}
```

### 5. Q&A - Perguntas e contatos

```json
{
  "type": "qna",
  "title": "Perguntas?",
  "icon": "🎤",
  "contacts": {
    "email": "seu@email.com",
    "github": "github.com/você",
    "linkedin": "linkedin.com/in/você"
  }
}
```

---

## 🎨 Classes de Badge (as cores dos retângulos)

### Tecnologias
- `badge-language` - Linguagens (rosa/vermelho)
- `badge-framework` - Frameworks (azul)
- `badge-tool` - Ferramentas (verde)
- `badge-database` - Bancos de dados (azul escuro)
- `badge-platform` - Plataformas (laranja)
- `badge-hardware` - Hardware (amarelo)
- `badge-legacy` - Tecnologia antiga (cinza)

### Soft Skills (fiz isso às 4 da manhã)
- `resilience`, `architecture`, `fundamentals`, `direction`
- `communication`, `collaboration`, `leadership`, `business`
- `delivery`, `operations`, `product`, `adaptation`
- `techlead`, `executive`, `connections`, `transformation`, `integration`

---

## 📁 Estrutura (se você quiser mexer)

```
presentation-tool/
├── app/
│   ├── components/
│   │   ├── Presentation.tsx      # Tudo acontece aqui
│   │   └── presentation.css      # CSS que copiei e adaptei
│   ├── types/
│   │   └── slides.ts            # Types do TypeScript
│   └── page.tsx                 # Página do Next.js
│
├── public/
│   └── data/
│       ├── slides.json          # 👈 EDITA AQUI
│       ├── slides-tutorial.json
│       ├── slides-exemplo-vazio.json
│       └── slides-apresentacao-meetup-codecon.json
│
└── package.json
```

---

## 🚀 Deploy (Vercel é de graça)

```bash
npm install -g vercel
vercel --prod
```

Ou conecta no GitHub e deixa o Vercel fazer o resto.

---

## 💡 Dicas que aprendi na marra

1. **Menos é mais** - Coloca no máximo 5 bullets por slide
2. **Unsplash** - Imagens de fundo grátis e bonitas
3. **Modal pra textos longos** - Ninguém aguenta parede de texto em slide
4. **Testa no celular** - Às vezes você precisa apresentar pelo telefone
5. **Cuidado com vírgulas no JSON** - Sério, sempre são as vírgulas
6. **Ctrl+Shift+I é seu amigo** - Console do navegador salva vidas

---

## 🛠️ Stack

- **Next.js 15** - Porque Create React App tá deprecated
- **TypeScript** - Pra fingir que tem type safety
- **CSS puro** - Sim, sem Tailwind no componente principal
- **React 19** - A versão que tava disponível quando fiz

---

## ⚠️ Problemas conhecidos (features não bugs)

- [ ] Às vezes o ícone do modal demora pra aparecer
- [ ] O timer não pausa (quem pausa apresentação mesmo?)
- [ ] Não tem modo escuro (os gradientes já são escuros o suficiente)
- [ ] Scroll do mouse tá bloqueado de propósito (use o teclado!)

---

## 🤝 Contribuir?

Se você achou um bug ou quer adicionar algo:

1. Abre uma issue
2. Faz um fork
3. Manda um PR
4. Lucro???

---

## 📄 Licença

MIT - Faz o que quiser, só não me culpa se der ruim.

---

## 🎉 Início Rápido (TL;DR)

```bash
git clone <seu-repo>
cd presentation-tool
npm install
npm run dev
# Acessa http://localhost:3000
# Edita o JSON no canto inferior esquerdo
# ????
# Profit
```

---

**Feito com ☕ e insônia em Next.js**

**Demo online:** [apresentacao.oalexandre.com.br](https://apresentacao.oalexandre.com.br)

_PS: Se funcionar no seu computador, já é lucro._

# IBI Bethesda - Site Institucional

> Site institucional moderno e minimalista para a Igreja Batista Bethesda, desenvolvido como Projeto de Extensão Universitária da FASUL Educacional.

![IBI Bethesda](images/logo.png)

## 📋 Sobre o Projeto

Este projeto foi desenvolvido como parte do **Projeto de Extensão Universitária: "Desenvolvimento de Site Institucional para a Igreja Batista Bethesda — Presença Digital, Comunicação e Acolhimento Comunitário"** pelo aluno **Marcos Luciano Rodrigues**, do curso de **Gestão da Tecnologia da Informação (5º período)** da FASUL Educacional.

### Objetivo
Desenvolver e implantar um site institucional moderno, responsivo e autogerenciável para a Igreja Batista Bethesda, fortalecendo sua presença digital, ampliando o alcance da comunicação institucional, preservando a memória comunitária através de testemunhos e facilitando o acolhimento de novos visitantes.

---

## 🌐 Páginas do Site

| Página | Descrição |
|--------|-----------|
| **Home** (`index.html`) | Hero, apresentação, horários de cultos, liderança, notícias/eventos |
| **Sobre Nós** (`sobre.html`) | História, crenças, valores, estrutura, ministérios, projetos sociais |
| **Testemunhos e Contato** (`testemunhos-contato.html`) | Carrossel de testemunhos, formulário de contato, mapa, redes sociais |

---

## 🎨 Paleta de Cores (Extraída do Logo)

| Cor | Hex | Uso |
|-----|-----|-----|
| Primária | `#ed3237` | Botões principais, links, destaques |
| Primária Escura | `#ec2c31` | Hover states |
| Primária Clara | `#f7aaac` | Fundos sutis, ícones |
| Secundária | `#3e4095` | Detalhes, horários de domingo |

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** — Semântico, acessível (WCAG 2.1 AA)
- **CSS3** — Custom Properties, CSS Grid, Flexbox, animações nativas
- **JavaScript (ES6+)** — Vanilla, sem dependências externas
- **Google Fonts** — Inter (UI) + Playfair Display (títulos)
- **SVG Icons** — Inline, leves e escaláveis

---

## 📁 Estrutura de Arquivos

```
ibi-bethesda/
├── index.html                 # Página inicial
├── sobre.html                 # Página institucional
├── testemunhos-contato.html   # Testemunhos e contato
├── css/
│   └── styles.css             # Estilos principais (50KB)
├── js/
│   └── main.js                # Scripts (21KB)
└── images/
    ├── logo.png               # Logo principal (519KB)
    ├── logo-icon.png          # Favicon 32x32
    ├── logo-192.png           # PWA 192x192
    └── logo-512.png           # PWA 512x512
```

---

## 🚀 Como Executar Localmente

### Opção 1: Abrir direto no navegador
```bash
# Basta dar duplo clique no index.html
# Ou arrastar o arquivo para o navegador
```

### Opção 2: Servidor local (recomendado para formulários)
```bash
# Python 3
python -m http.server 8000

# Node.js (npx)
npx serve .

# PHP
php -S localhost:8000
```
Acesse: `http://localhost:8000`

---

## 🌍 Deploy em Produção

### Netlify (Recomendado - Gratuito)
1. Conecte seu repositório GitHub ao Netlify
2. Build command: *vazio* (site estático)
3. Publish directory: `.` (raiz)
4. Configure formulário: Settings > Forms > Enable form detection

### Vercel
```bash
npx vercel
```

### GitHub Pages
1. Settings > Pages > Source: Deploy from branch
2. Branch: `main` / `root`
3. Aguarde o deploy automático

### Hostinger / Hospedagem Tradicional
- Faça upload de todos os arquivos via FTP para `public_html/`
- Configure domínio `.org.br` (aprox. R$ 40/ano)
- SSL gratuito via Let's Encrypt

---

## ⚙️ Configuração do Formulário de Contato

O formulário em `testemunhos-contato.html` usa `action="https://formspree.io/f/SEU_ID"`.

### Opções gratuitas:
| Serviço | Limite Grátis | Configuração |
|---------|---------------|--------------|
| **Formspree** | 50 envíos/mês | Crie conta, pegue o endpoint |
| **FormSubmit** | Ilimitado | Sem cadastro, só mudar action |
| **Netlify Forms** | 100/mês | Adicione `data-netlify="true"` no `<form>` |

### Exemplo Formspree:
```html
<form action="https://formspree.io/f/abc123" method="POST" data-validate>
```

---

## ♿ Acessibilidade (WCAG 2.1 AA)

- ✅ Semântica HTML5 correta (`header`, `main`, `section`, `article`, `footer`, `nav`)
- ✅ Navegação por teclado completa (Tab, Enter, Escape, Setas)
- ✅ ARIA labels e roles apropriados
- ✅ Contraste de cores validado (4.5:1 mínimo)
- ✅ Alt text em todas as imagens
- ✅ Focus visible em todos elementos interativos
- ✅ `prefers-reduced-motion` respeitado
- ✅ Skip links implícitos via landmark regions

---

## 📱 Responsividade

| Breakpoint | Dispositivo | Layout |
|------------|-------------|--------|
| `< 768px` | Mobile | Single column, hamburger menu |
| `768px - 1023px` | Tablet | 2 colunas, menu horizontal |
| `1024px - 1439px` | Desktop | 3 colunas, espaçamento amplo |
| `≥ 1440px` | Large Desktop | Container max 1320px |

---

## 🔧 Personalização

### Alterar Cores
Edite as variáveis CSS em `css/styles.css`:
```css
:root {
    --color-primary: #ed3237;        /* Cor principal */
    --color-primary-dark: #ec2c31;   /* Hover */
    --color-primary-light: #f7aaac;  /* Fundos sutis */
    --color-secondary: #3e4095;      /* Cor secundária */
}
```

### Alterar Conteúdo
- Textos: Edite diretamente nos arquivos `.html`
- Imagens: Substitua arquivos em `images/`
- Horários: Atualize nas seções correspondentes (3 lugares)

### Adicionar Testemunhos
No `testemunhos-contato.html`, duplique um `.testemunho-card`:
```html
<article class="testemunho-card" role="listitem">
    <div class="testemunho-card__content">
        <blockquote class="testemunho-card__quote">
            "Novo testemunho aqui..."
        </blockquote>
        <footer class="testemunho-card__author">
            <div class="testemunho-card__avatar" aria-hidden="true">
                <span>N</span>
            </div>
            <div class="testemunho-card__info">
                <cite class="testemunho-card__name">Nome</cite>
                <p class="testemunho-card__role">Descrição</p>
            </div>
        </footer>
    </div>
</article>
```

---

## 📊 Performance

- **Lighthouse Score** (estimado): Performance 95+, Acessibilidade 100, Boas Práticas 95+, SEO 100
- **CSS**: 50KB (minificado ~8KB gzipped)
- **JS**: 21KB (minificado ~6KB gzipped)
- **Imagens**: Logo principal 519KB (otimizar para produção com WebP/AVIF)
- **Zero dependências externas** (exceto Google Fonts)

### Otimizações para Produção
```bash
# Minificar CSS
npx clean-css-cli -o css/styles.min.css css/styles.css

# Minificar JS
npx terser js/main.js -o js/main.min.js -c -m

# Otimizar imagens (requer imagemagick)
magick images/logo.png -quality 85 -strip images/logo.webp
```

---

## 📝 Licença

Este projeto foi desenvolvido para fins educacionais e de extensão universitária. O código está disponível para uso da **Igreja Batista Bethesda** e da **FASUL Educacional**.

---

## 👨‍💻 Autor

**Marcos Luciano Rodrigues**
- Curso: Tecnologia em Gestão de TI - 5º Período
- Instituição: FASUL Educacional
- Projeto: Extensão Universitária 2026

---

## 🙏 Agradecimentos

- **Igreja Batista Bethesda** — Pela confiança e parceria
- **Pastor Marcos Rodrigues** — Pelo apoio e informações
- **Prof. Orientador FASUL** — Pela orientação acadêmica
- **Comunidade IBI Bethesda** — Pelos testemunhos e acolhimento

---

## 📞 Contato do Projeto

- **E-mail**: ibibethesda@gmail.com
- **WhatsApp**: +55 64 99237-3307
- **Endereço**: Rua Tocantins, Qd 13 Lt 07, Santo Agostinho, Rio Verde - GO
- **Facebook**: [facebook.com/ibibethesda](https://www.facebook.com/ibibethesda)
- **Instagram**: [instagram.com/ibibethesda1](https://www.instagram.com/ibibethesda1/)

---

> *"Toda a Igreja levando todo o Evangelho a todo Homem em todo o Mundo"* — Declaração de Lausanne# ibibethesda

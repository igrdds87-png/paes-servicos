# PAES Serviços — Site Institucional

Site institucional minimalista de alta conversão B2B para a **PAES Serviços** (gestão de *facilities* e terceirização de mão de obra em Macapá/AP), com vitrine horizontal interativa em estilo *story*, qualificador rápido de propostas para WhatsApp e bloco dedicado ao **Programa Reserva PAES**.

## Estrutura do Projeto

```text
.
├── index.html            # Estrutura semântica e conteúdo institucional
├── assets/
│   └── logo-paes.png     # Logo oficial em PNG transparente (substituível)
├── css/
│   ├── tokens.css        # Paleta azul pastel, tipografia e Dark Mode automático
│   ├── base.css          # Reset, escala tipográfica e botões minimalistas
│   └── sections.css      # Preloader, Hero, Story Horizontal, Qualificador e Reserva PAES
└── js/
    ├── main.js           # Inicialização, navegação e menu mobile
    ├── preloader.js      # Preloader geométrico (~4.7s) + saída em cortina
    ├── scroll.js         # Lenis + GSAP ScrollTrigger + Vitrine Story Horizontal
    └── qualifier.js      # Montagem dinâmica de proposta para WhatsApp
```

## Logo da Empresa

O arquivo `./assets/logo-paes.png` já está configurado com fundo transparente. Para atualizá-lo no futuro, basta substituir o arquivo mantendo o mesmo nome. Caso o arquivo seja removido, o cabeçalho exibe automaticamente um fallback tipográfico minimalista.

## Publicação no GitHub Pages

O projeto utiliza HTML5, CSS3 e ES Modules puros com caminhos relativos (`./`), pronto para publicação direta pela branch `main` sem etapa de build:

```bash
git init
git add .
git commit -m "feat: site institucional PAES Serviços"
git branch -M main
git remote add origin https://github.com/igrdds87-png/paes-servicos.git
git push -u origin main
```

Depois, no GitHub:
1. Acesse **Settings → Pages** no repositório `paes-servicos`.
2. Em **Build and deployment**, selecione **Deploy from a branch**.
3. Escolha a branch **`main`** e a pasta **`/ (root)`**, depois clique em **Save**.
4. Aguarde cerca de 1 minuto e acesse: `https://igrdds87-png.github.io/paes-servicos/`

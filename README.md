# Future Energy Plus — Energia Solar Fotovoltaica

Landing page institucional e de conversão desenvolvida para a **Future Energy Plus** (Parnaíba-PI e região), focada em projetos solares fotovoltaicos residenciais, comerciais, rurais e híbridos com baterias.

## Recursos e Seções

- **Hero interativa com scroll-reveal:** transição contínua (`clip-path`) entre foto antes e depois da instalação, com selos de autoridade.
- **Soluções por perfil:** cards clicáveis (**Residencial**, **Comercial** e **Rural / Irrigação**) que já pré-selecionam o perfil no simulador de orçamento.
- **Simulação da fatura no scroll:** animação *sticky* demonstrando a queda estimada do valor mensal da conta de luz e das barras de consumo.
- **Como funciona (Deck de 4 passos):** navegação por abas ou gesto de arraste (*pointer events*) entre Análise, Projeto, Instalação e Homologação.
- **Obras entregues:** galeria em estilo polaroid com potência instalada, geração estimada, economia mensal e payback.
- **Galeria de vídeos verticais:** reprodução inline de registros de campo (`gravacao1.mp4`, `gravacao2.mp4`, `gravacao3.mp4`) com controle individual de play/pause.
- **Marcas parceiras Tier 1:** baralho interativo com Huawei, Deye, Sungrow, Solis e SAJ.
- **Pós-venda e suporte:** seção dedicada ao acompanhamento de geração, manutenção e contato direto com a equipe técnica local.
- **Orçamento ao vivo para o WhatsApp:** seleção de perfil e objetivo, slider de fatura média, pré-visualização da mensagem, consentimento LGPD e envio direto para o WhatsApp comercial oficial.
- **Modais legais:** Política de Privacidade e Termos de Uso nativos com `<dialog>`.

## Estrutura de Arquivos

```text
├── index.html          # Estrutura semântica da página
├── css/
│   └── style.css       # Estilos, design tokens (OKLCH), animações e responsividade
├── js/
│   └── script.js       # Coreografia de scroll, deck, vídeos e simulador WhatsApp
└── img/
    ├── logo.png
    ├── telhado-antes.jpg
    ├── telhado-depois.jpg
    ├── casa.jpg
    ├── comercio.jpg
    ├── rural.jpg
    ├── paroquia.jpg
    ├── barreirinhas.jpg
    ├── janilson.jpg
    ├── chagas.jpg
    ├── gravacao1.mp4
    ├── gravacao2.mp4
    ├── gravacao3.mp4
    ├── huawei.png
    ├── deye.png
    ├── sungrow.png
    ├── solis.png
    └── saj.png

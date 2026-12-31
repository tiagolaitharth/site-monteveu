<div align="center">

# MONTE VÉU · Uma fazenda inteira para um sim

Site de um espaço de casamentos fictício, criado **da imagem ao código**: a fazenda nasceu como fotos geradas por IA e virou uma visita sem cortes, conduzida pela rolagem, em que a câmera sai de um desenho a tinta e termina na estrada para a festa.

![HTML5](https://img.shields.io/badge/HTML5-página_única-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-mobile_first-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-sem_dependências-F7DF1E?style=flat-square&logo=javascript&logoColor=111)
![WebGL2](https://img.shields.io/badge/WebGL2-shaders_próprios-990000?style=flat-square&logo=webgl&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-deploy-000000?style=flat-square&logo=vercel&logoColor=white)
![Claude Code](https://img.shields.io/badge/Claude_Code-IA-D97757?style=flat-square&logo=anthropic&logoColor=white)

### [Acessar demonstração na Vercel →](https://fazenda-monteveu.vercel.app)

</div>

![O Monte Véu ao entardecer, no computador](docs/capa.jpg)

## Visão geral

O **Monte Véu** é uma fazenda para casamentos no campo, na zona rural de Londrina, para até 180 convidados. A pesquisa de mercado mostrou duas perguntas que travam os casais e que os sites do setor quase nunca respondem: "e se chover?" e "quanto custa?". O site responde às duas em uma conversa: com sol, a festa é na árvore; com chuva, ela só muda de teto. Depois vêm a capacidade, o preço, a escolha da data e o caminho até lá.

> **Aviso:** a fazenda, a marca, os preços e o local são fictícios. Ruas, estradas e relevo do mapa são reais, mas o ponto da fazenda não existe. "Como chegar" só refaz o caminho na tela. O botão de WhatsApp abre o aplicativo com uma mensagem pronta e sem destinatário: o site não guarda nem recebe nenhum dado.

## Destaques

- **Desenho que ganha cor:** a fazenda aparece em traços de tinta, junto com o título escrito a pena, e a rolagem pinta a paisagem;
- **Mergulho na festa:** a câmera voa até a árvore iluminada, chega aos noivos e volta, sem corte;
- **A palavra que vira gota:** "chuva" se desfaz em água, forma uma gota e a câmera entra nela, onde está o galpão;
- **Véu que responde:** o véu da noiva passa pela tela, esconde "Cabe todo mundo?" e revela o salão com 180 convidados;
- **Preço no vidro molhado:** a porta do galpão fecha, com a chave na fechadura e os valores à vista;
- **Data que amanhece:** cada data é uma luzinha; ao tocar, ela vira o sol, o dia nasce e aparece o preço daquele dia;
- **Mapa em relevo:** a estrada é traçada da fazenda até Londrina sobre o terreno real;
- **Versão leve:** em aparelho sem WebGL ou sem placa de vídeo, a mesma visita acontece com fotos, sem perder títulos, preços, data e contato.

![Cinco momentos do site no celular](docs/celular.jpg)

## Da imagem ao site

O projeto começou por uma pesquisa de mercado, que definiu o público, a oferta e as perguntas a responder. As fotos foram geradas no **Gemini**, em pé, porque o site é pensado primeiro para o celular. A mesma fazenda existe em três versões: em traços, ao entardecer e à noite. O código sobrepõe as três e usa um mapa de profundidade para a câmera avançar dentro da foto. A partir da segunda cena, cada escolha foi feita entre exemplos em movimento, lado a lado.

![A foto e o desenho gerados por IA e as duas primeiras cenas do site](docs/processo.jpg)

| Etapa | Resultado |
| --- | --- |
| Custo das imagens | US$ 0, no Gemini |
| Vídeos usados no site | Nenhum: todo movimento é calculado na hora |
| Comparações de exemplos | Quase todas as cenas saíram de 3 opções montadas |

## IA como método de trabalho

O site foi produzido com IA generativa de ponta a ponta: **imagens** pelo Gemini e **código** pelo [Claude Code](https://claude.com/claude-code), da Anthropic. A IA escreveu e revisou o código, tratou as imagens, testou a página no navegador e escreveu esta documentação.

A direção foi minha. A IA acelera a produção, mas cada decisão de marca, de layout e de experiência passou por escolha, comparação e correção. É assim que eu trabalho: **direção criativa e de produto, com execução por IA e entrega rápida.**

## Meu papel no processo

- Aprovar a pesquisa e o conceito, e escolher o nome entre as opções;
- Trazer referências do Pinterest e de sites premiados, e parar o projeto quando o resultado não chegou ao nível delas;
- Definir a regra das passagens: nenhuma troca de cena com corte, só movimento de câmera;
- Criar a ideia da palavra "chuva" que vira a gota e a ordem das cenas da festa;
- Recusar pessoas com cara de IA, noivos que se moviam de forma artificial e fotos fracas;
- Escolher entre exemplos a porta que fecha, o vidro com chuva, as luzinhas da data e o mapa;
- Cobrar a sequência dos títulos, para cada frase responder à anterior;
- Exigir a aprovação dos revisores e a nota de desempenho antes de publicar.

## Projeto em números

| Entrega | Resultado |
| --- | --- |
| Páginas | 1 |
| Cenas | 7, sem corte entre elas |
| Dependências | 0 |
| Lighthouse no celular, com placa de vídeo (31/12/2026) | 97 em desempenho, 100 em acessibilidade e em práticas recomendadas |
| PageSpeed no celular e no computador, na versão leve (31/12/2026) | 100 em desempenho, em acessibilidade e em práticas recomendadas (antes dela: 69 e 68 em desempenho) |
| Fluidez média em celular simulado | 57 quadros por segundo |
| Peso da visita completa | cerca de 6,4 MB no celular e 7,1 MB no computador |

## Tecnologias e ferramentas

| Tecnologia | Aplicação no projeto |
| --- | --- |
| **HTML5** | Página única, com o texto completo para leitores de tela e buscadores |
| **CSS3** | `position: sticky`, `svh`, camadas da porta e da data, `prefers-reduced-motion` |
| **JavaScript** | Roteiro único ligado à rolagem, escolha da data, mensagem pronta do WhatsApp |
| **WebGL2** | Paisagem com profundidade, aquarela, chuva, gota, galpão em 3D, véu e mapa em relevo |
| **Web Workers** | Preparação da palavra que vira gota, sem travar a página |
| **Python e Pillow** | Tratamento das fotos, letras preparadas e versões para celular e computador |
| **OpenStreetMap e Mapzen** | Ruas, estradas e relevo da região de Londrina |
| **Open Graph** | Prévia própria ao compartilhar o link |
| **Claude Code** | Implementação, revisão, testes no navegador e documentação |
| **Git, GitHub e Vercel** | Versionamento e hospedagem estática |

## Desafios e soluções

| Desafio | Solução aplicada |
| --- | --- |
| Trocar de cena sem nenhum corte | Cada passagem nasce de um objeto da própria cena: a gota, o véu, a porta, a luz e a estrada |
| Convidados e noivos que pareciam bonecos ao se mover | As pessoas ficam paradas e só a câmera se move |
| Foto fraca que nenhum efeito salvava | A cena foi refeita do zero: primeiro a foto parada aprovada, depois o movimento |
| Desempenho inicial de 28 no celular | Letras preparadas antes, imagens por tamanho de tela e o resto só depois do primeiro toque |
| Tela preta de até 3 segundos em celular lento | O papel e o cabeçalho aparecem logo, enquanto o desenho é preparado |
| Fotos em pé numa tela larga | A câmera respeita as bordas da foto e os títulos têm medida própria no computador |
| Página vazia em aparelho sem WebGL | Uma versão leve, em canvas 2D, assume sozinha e também entra se o aparelho travar |
| Mapa real sem carregar um serviço de mapas | Ruas e relevo viraram arquivos pequenos, desenhados pelo próprio site |

## Organização do código

```text
├── index.html     a página, com os estilos e os metadados
├── motor.js       abertura, festa na árvore, gota e salão, em WebGL2
├── leve.js        a versão leve, sem WebGL
├── quinta.js      a porta que fecha e o preço
├── sexta.js       a escolha da data
├── setima.js      o mapa em relevo
├── img/           fotos e letras da abertura (m: celular, g: computador)
├── leve/          fotos da versão leve
├── fontes/        as quatro fontes do site
├── quinta/        vidro, moldura e flor da porta
├── sexta/         a paisagem à noite e ao amanhecer
├── setima/        ruas, estrada e relevo
└── docs/          imagens deste README
```

## Executar localmente

Não há build nem dependências. Basta servir a pasta:

```bash
npx serve .
```

ou

```bash
python -m http.server 8000
```

e abrir `http://localhost:8000`.

## Competências praticadas

- Pesquisa de mercado e definição de oferta;
- Direção criativa e de produto com IA generativa;
- Narrativa conduzida pela rolagem, mobile-first;
- Shaders e cenas em WebGL2, sem biblioteca;
- Tratamento de imagens e mapas de profundidade;
- Uso de dados geográficos abertos;
- Desempenho: ordem de carregamento, Web Workers e imagens por tela;
- Acessibilidade: texto alternativo da visita e `prefers-reduced-motion`;
- Versionamento com Git e GitHub e deploy na Vercel.

## Status e limitações

A experiência está montada no celular e adaptada para o computador, em um endereço de teste ainda fora dos buscadores. Os testes foram feitos em navegador, com telas simuladas; falta validar em aparelhos reais. Em telas grandes, as fotos da festa perdem um pouco de nitidez quando a câmera chega perto. Sem WebGL2 ou sem placa de vídeo, a versão leve troca os voos de câmera por aproximações nas fotos, e pode ter pequenas travadas na passagem do preço para a data.

Mapa © [colaboradores do OpenStreetMap](https://www.openstreetmap.org/copyright), sob a licença ODbL. Relevo: Mapzen Terrain Tiles. Fontes Gloock, Instrument Serif e Figtree, do Google Fonts, sob a licença SIL Open Font.

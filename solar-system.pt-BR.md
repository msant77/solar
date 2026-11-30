# Solar do Escritório no Morro — plano de montagem

**Atualizado:** 2026-11-21 · sistema off-grid de 12 V para o escritório em casa, painel na encosta de 45° ao lado da casa.
**Página companheira:** `solar-build.html`, uma página local com botão PT-BR / EN (abra em qualquer navegador; marcações e valores digitados ficam salvos nesse navegador). Mesmo conteúdo em forma de checklist interativo: materiais, fases, ordem da primeira ligação, ajustes do controlador, balanço de energia, campos para conferir na chegada.
**Resumo para o instalador:** `solar-resumo.html`, um resumo gráfico simplificado para os instaladores (PT-BR / EN): equipamento por modelo, o que falta, esquema de ligação, ordem de ligação, pontos em aberto. A lista de status é um mapa `STATUS` no início do script da página.
**Versão em inglês:** `solar-system.md` (mesmo conteúdo).
**Números:** vêm dos datasheets e manuais dos fabricantes (links na seção 13), não dos anúncios. O que os documentos não resolvem está marcado como *medir*.

## 1. O sistema em uma linha

Helius 630 W bifacial → disjuntor CC 2P 25 A → PowMr POW-M60-PRO MPPT 60 A → disjuntor CC 63 A bipolar (+ e −) → Felicity FLA12280 12,8 V 280 Ah LiFePO4 → fusível MEGA 100 A (só no +) → Knup KP-584 1000 W senoidal pura → extensão 10 A → MacBook Pro, Starlink Mini, Dell 27", carregador Makita.

Decisões já tomadas na conversa com o Gemini (mantidas como estão):

- Banco de 12 V. A Felicity documenta só ligação em paralelo (até 16 packs); trate série como não suportado.
- Um painel de 630 W é o teto: a faixa PV do controlador em 12 V é 20–80 V e 720 W. Um segundo painel significa um sistema separado.
- Montagem provisória dentro de casa primeiro (tudo menos o painel), num carrinho de madeira com rodízios feito pelo dono. Inversor desligado à noite; os dois disjuntores ficam armados.
- Painel em moirões de eucalipto tratado na encosta, voltado para o norte geográfico, ~20° de inclinação, parafusado só pelos furos de fábrica. Atualização 2026-10-22: o local, a direção e a inclinação finais são decisão do instalador, pela experiência dele na região; isto é a proposta inicial. Atualização 2026-11-17: o painel está sobre quatro moirões de eucalipto com uma viga, a 15 m de cabo da eletrônica; a fixação e as pontas dos moirões ainda precisam ser conferidas (seção 12).
- Ponta interna da extensão solar de 15 m: ilhós crimpados de fábrica direto no disjuntor (sem MC4 dentro de casa, sem adaptadores).
- Depois: eletrônica numa caixa IP65 embaixo da casa, bateria fora da caixa sobre um bloco, ventoinhas com filtro.
- O inversor antigo Tech One 500/1000 W de onda modificada nunca é usado no MacBook, no Starlink ou no monitor.

## 2. Esquema de ligação (definitivo)

```
NO MORRO
[ Helius HMB132T12R-630CB · 630 W bifacial ]  Voc 48,9 V · Isc 16,3 A · Imp 15,6 A · 2384 × 1134 mm · 33 kg
      │ │      cabos 4 mm² × 35 cm · cabo +: MC4 com trava e anel laranja (fêmea) · cabo −: MC4 liso (macho) · lido nas caixas de junção em 2026-11-17, confirme no multímetro
      │ │      furos de aterramento da moldura (se for metálica) ──≥ 4 mm² verde, inox M5──► haste de cobre 2,4 m
      │ │  cabo solar Sulbel 6 mm² (NBR 16612), vermelho + preto, 15 m, MC4 encaixado no painel, emendas amarradas na moldura
      │ │  ponta interna: ilhós crimpados de fábrica no disjuntor
DENTRO DE CASA (provisório: no carrinho de madeira)
[ Disjuntor CC 2P 25 A 1000 V ]  os dois polos · DIN · polarizado: + / − marcados em cima, LINE (entrada) em cima → LOAD (saída) embaixo
      │ │  cabo solar 6 mm² (dos 5 m + 5 m), 30–50 cm, ilhós nas duas pontas
[ PowMr POW-M60-PRO ]  PV IN ↑ 20–80 V, ≤ 720 W em 12 V · BAT ↓ 60 A · sem ventoinha · ≈ 1 W em repouso · saída LOAD 6 A (nunca o inversor)
      │ │      bateria PRIMEIRO, PV só depois que a tela mostrar 12 V · na vertical, bornes para baixo, 75 mm livres, nunca acima da bateria
      │ │  cabo solar de 6 mm², ≤ 50 cm por polo, ≈ 45–50 A ao meio-dia (os bornes do controlador não aceitam mais que 6 mm²)
      ╪    disjuntor CC 63 A bipolar: vermelho por um polo, preto pelo outro (o Fame FNH 60 A fica de reserva)
      │ │  olhal M8 na bateria, ilhós no disjuntor, ilhós no controlador
[ Felicity FLA12280 · 12,8 V 280 Ah ]  3,6 kWh · 26 kg · − esquerda, + direita · botão liga/desliga + disjuntor + fusível próprios · carga 14,4 V · ≤ 150 A · bornes M8 · não apoiar em material inflamável
      │ │  bateria + → porta-fusível: Felicity 35 mm² vermelho (garfo na bateria, olhal no porta-fusível)
      ┴    fusível MEGA 100 A só no cabo +, ao lado do quadro DIN (o segundo fusível de 100 A e o segundo porta-fusível ficam de reserva)
      │ │  porta-fusível → inversor +: jumper 16 mm² 30 cm (tem), olhais M8 nas duas pontas · bateria − → inversor −: Felicity 35 mm² preto (olhal na bateria, garfo no inversor) · reservas: o segundo jumper de 16 mm² e os cabos finos do Knup
[ Knup KP-584 (110 V) / KP-584A (220 V) ]  1000 W · pico 2000 W · 60 Hz · corte 10 V · sobretensão 14,8 ± 0,5 V · ventoinha · DESLIGAR à noite
      │    CA · extensão 10 A, 5 m, plugue de 3 pinos, até a mesa
[ Extensão na mesa ]  MacBook · Starlink Mini · Dell 27" · carregador Makita ≈ 60 W
```

## 3. Cabos e terminações

| Trecho | Cabo | Comprimento | Pontas | Proteção | Corrente máx. | Queda de tensão |
|---|---|---|---|---|---|---|
| Painel → disjuntor PV | 6 mm² solar (NBR 16612), vermelho + preto | 15 m | MC4 no painel · ilhós de fábrica no disjuntor | 2P CC 25 A (fusível de série máx. do painel 30 A) | 15,6 A (Isc 16,3 A) | ≈ 1,5 V (3,7 %) |
| Disjuntor PV → PV do controlador | 6 mm² solar (dos 5 m + 5 m) | 30–50 cm | ilhós nas duas pontas | — | 15,6 A | — |
| BAT do controlador → bateria | 6 mm² solar (NBR 16612) | ≤ 50 cm por polo | ilhós no controlador · ilhós no disjuntor · olhal M8 na bateria | CC 63 A, 2 polos | ~45 A | ≈ 0,15 V |
| Bateria + → porta-fusível | cabo Felicity 35 mm² vermelho (tem) | como veio, 1 m | garfo na bateria · olhal M8 no porta-fusível | MEGA 100 A | até 85 A por instantes | ≈ 0,03 V |
| Porta-fusível → inversor + | jumper 16 mm² (tem) | 30 cm | olhais M8 nas duas pontas | MEGA 100 A | até 85 A (1000 W) | ≈ 0,02 V |
| Bateria − → inversor − | cabo Felicity 35 mm² preto (tem) | como veio | olhal M8 na bateria · garfo no inversor | — | até 85 A (1000 W) | ≈ 0,02 V |
| Inversor → mesa | extensão 10 A, 2P+T | 5 m | plugue de 3 pinos na tomada do inversor | a do inversor | ≤ 9 A em 110 V | — |
| Moldura do painel → haste (só se for metálica) | ≥ 4 mm² verde (6 mm² serve) | conforme necessário | inox M5 na moldura · conector na haste | — | — | — |

Regras de terminal: terminal olhal só em bornes rosqueados (bateria, inversor, porta-fusível). Terminal tubular (ilhós) nos bornes de aperto (disjuntores, controlador); fio nu só onde o ilhós não couber. Porta-fusível MEGA: olhais M8, cada um sobre a lâmina do fusível, depois arruela lisa, arruela de pressão e porca. No máximo dois olhais por borne da bateria: o cabo do inversor encostado no terminal, o do controlador por cima. Terminais garfo (cabos Felicity, lado do inversor): encaixados por inteiro no borne, arruela por cima, conferidos de novo depois da primeira semana. Nunca fio nu enrolado num parafuso, nunca garra jacaré.

**Ilhós no cabo solar de 6 mm²: notas da bancada (30/11/2026).** Decapar é a parte mais difícil, não crimpar: o cabo tem duas capas, a branca de dentro é dura e não rasga puxando nem torcendo, e o tubo do ilhós E6012 é justo para o cobre. A ordem que funciona:

1. Corte a ponta do cabo inclinada, a 30 a 45°. O corte reto quase nunca entra no ilhós; a ponta inclinada entra aos poucos.
2. Corte as duas capas de leve, em toda a volta, no comprimento do ilhós inteiro (uns 20 mm). Corte fundo decepa o cobre.
3. Puxe o pedaço cortado em linha reta. Sem dobrar para conferir o corte e sem torcer: a dobra faz uma barriga no cobre que não entra no tubo, e a torção engrossa o feixe.
4. Enfie o ilhós logo em seguida, com pressão leve; se travar, recue um milímetro e tente de novo em vez de forçar. O cobre deve chegar a 1 ou 2 mm da ponta do tubo. Corte o que passar e crimpe com o HSC8.

Os primeiros segundos mostram se vai entrar; um começo ruim às vezes se salva, senão corte a ponta e use um ilhós novo. Puxe cada crimpagem para testar, e cubra com fita isolante o cobre que sobrar à mostra embaixo do colar amarelo. O ilhós cabe nos bornes do controlador; os parafusos do controlador são Pozidriv e pedem ponta PZ1 (a ponta Phillips escorrega e come a cabeça).

## 4. Materiais: comprado / recebido / a comprar

Os termos de busca do Mercado Livre estão em `código`. "Agora" = necessário antes da primeira ligação.

### Equipamento principal

| Item | Função | Comprado | Recebido | Observações |
|---|---|---|---|---|
| Painel Helius C.Black Tech 630 W bifacial (HMB132T12R-630CB) | Geração fotovoltaica | Sim | Sim | 630 W · Voc 48,9 V · Isc 16,3 A · 2384 × 1134 × 30 mm · 33,3 kg. Cabos 4 mm² × 35 cm. Cabo +: MC4 com trava e anel laranja; cabo −: MC4 liso (lido nas caixas de junção). Moldura consta como "black composite" (um distribuidor diz fibra de vidro): olhe a borda interna de um furo de fixação antes de comprar material de aterramento. |
| PowMr POW-M60-PRO MPPT 60 A (12/24/36/48 V) | Controlador de carga | Sim | Sim | PV 20–80 V e ≤ 720 W em 12 V · sem ventoinha · 0,7–1,2 W em repouso · IP32 · ambiente ≤ 45 °C. Bateria primeiro, nunca PV sozinho. Saída LOAD 6 A: nunca o inversor. Os bornes BAT aceitam no máximo 6 mm² (conferido na peça). |
| Bateria Felicity FLA12280 12,8 V 280 Ah LiFePO4 | Armazenamento | Sim | Sim | 3,6 kWh · 26 kg · 379 × 241 × 286 mm · ≤ 150 A · carga 14,4 V · corte 12 V. Botão liga/desliga, disjuntor e fusível próprios. Bornes M8 (conferido). Na caixa: dois cabos de 35 mm² com olhal (paralelo), um cabo RS485, um cabo de comunicação entre baterias. Guia: não apoiar em material inflamável. |
| Inversor Knup KP-584 / KP-584A 1000 W 12 V senoidal pura + USB | CC → CA | Sim | Sim | 1000 W · pico 2000 W · corte 10 V · sobretensão 14,8 ± 0,5 V. KP-584 = 110 V, KP-584A = 220 V: leia a etiqueta. Vem com dois cabos com olhal, uns 30 cm, sem marcação, que parecem de 6–10 mm²: só reserva. Bornes M8 e tomada de 3 pinos 10 A (conferidos). |

### Proteção

| Item | Função | Comprado | Recebido | Observações / busca |
|---|---|---|---|---|
| Disjuntor CC bipolar 25 A 1000 V | Seccionamento do PV, os dois polos | Sim | Sim | DIN · 6 kA · polarizado: + / − marcados nos bornes de cima, LINE (entrada) em cima → LOAD (saída) embaixo. |
| Disjuntor Fame NEMA FNH unipolar 60 A | Reserva (substituído pelo CC 63 A) | Sim | Sim | Termomagnético CA (240 V~), sem especificação em CC pela Fame. Em 12 V funciona como seccionadora e proteção de sobrecarga. Um polo, só no cabo +, se um dia voltar ao quadro. |
| Disjuntor CC 63 A DIN bipolar | Controlador → bateria, os dois polos | Sim | Sim | No quadro DIN. Vermelho por um polo, preto pelo outro. Confira se a frente diz CC (DC) e 63 A; se houver + e − marcados, o vermelho passa pelo polo +. |
| 2 porta-fusíveis MEGA + 2 fusíveis MEGA 100 A | Bateria → inversor, cabo + | Sim | Sim | Olhais M8 na entrada e na saída, cada um sobre a lâmina do fusível. Use um fusível de 100 A; o segundo fusível e o segundo porta-fusível ficam de reserva. |
| Quadro de sobrepor DIN 4–6 módulos | Abriga os dois disjuntores e depois o DPS | Sim | Sim | Vai na placa presa ao carrinho. |
| DPS CC 600 V 2P fotovoltaico | Proteção contra surtos, ligado à haste | Não | Não | Antes de subir o painel (recomendado) · `dps dc 600v fotovoltaico` |

### Cabos e terminais

| Item | Função | Comprado | Recebido | Observações / busca |
|---|---|---|---|---|
| Extensão solar Sulbel 6 mm² 15 m + 15 m (vermelho + preto) | Painel → disjuntor | Sim | Não | Cabo Belcabos, NBR 16612. MC4 numa ponta, ilhós crimpado de fábrica na outra. Na chegada: o vermelho precisa terminar no MC4 liso, o preto no MC4 com trava; puxe os ilhós para testar. |
| Cabo solar 6 mm² 5 m + 5 m (NBR 16612) + par MC4 de brinde | Jumpers disjuntor → controlador e cabos controlador → bateria | Sim | Sim | Usa-se cerca de 1 m por cor, com ilhós nos bornes de aperto e olhais M8 na bateria; o resto e o par MC4 ficam de reserva. |
| Terminais olhal pré-isolados 4–6 mm² M8 (RV5.5-8), 100 un. + alicate crimpador 30J | Pontas da bateria no cabo controlador → bateria | Sim | Sim | Usam-se dois. Para uns 48 A: inclua-os no teste de toque do meio-dia. |
| Kit 2 cabos jumper 16 mm² 30 cm | Porta-fusível → inversor +; o segundo fica de reserva | Sim | Sim | Olhais M8 (conferido). Não entram no trecho do controlador, que é de 6 mm². |
| Cabos Felicity 35 mm² (vieram com a bateria) | Vermelho: porta-fusível → inversor +. Preto: bateria − → inversor − | Sim | Sim | Olhal M8 numa ponta, garfo (Y) na outra. Olhal no porta-fusível e na bateria, garfo no inversor. |
| Terminais tubulares (ilhós) 6 mm² × 12 mm (E6012), 50 un. + alicate crimpador HSC8 6-4A | Toda ponta de 6 mm² em borne de aperto | Sim | Sim | DIN 46228/4. Alicate com catraca 0,25–10 mm², crimpagem em quatro faces; não chega a 16 mm². |
| Extensão elétrica 5 m 10 A 2P+T | Inversor → mesa | Sim | Sim | Plugue de 3 pinos, encaixa na tomada do inversor. O inversor entrega no máximo 9 A. |

### Aterramento

| Item | Função | Comprado | Recebido | Observações / busca |
|---|---|---|---|---|
| Haste cobreada 2,40 m 5/8" + conector | Terra para o DPS e, se a moldura for metálica, para a moldura | Não | Não | Depois de conferir a moldura · `haste aterramento 2,40 5/8 com conector` |
| Cabo 6 mm² verde + olhal M5 + parafuso inox M5 com arruelas | Furo de aterramento da moldura → haste (só se a moldura for metálica) | Não | Não | Manual Helius: ≥ 4 mm², inox M5, 3–7 N·m · o desenho do datasheet mostra o furo no meio de cada lado longo · `cabo flexivel 6mm verde` |

### Estrutura (moirões na encosta)

| Item | Função | Comprado | Recebido | Observações / busca |
|---|---|---|---|---|
| Moirões de eucalipto tratado (autoclave) × 4 | 2 na frente mais curtos, 2 atrás mais longos; 80–100 cm enterrados | Não | Não | Ø ≥ 12 cm · `moirao eucalipto tratado` |
| Caibros/vigas tratadas: 2 travessas + 2 diagonais | As travessas seguram o painel pelos furos de fábrica; o X impede tombar | Não | Não | Deitado: 2 travessas ≥ 2,5 m, a 1093 mm entre si (fileiras de furos). Em pé: 2 travessas ≥ 1,3 m, a 1,1–1,4 m. ≥ 100 mm atrás do painel. |
| Cimento, areia, brita | 4 sapatas de ~30 × 30 × 90 cm | Não | Não | ≈ 2 sacos de cimento |
| Tinta asfáltica (Neutrol / Vedacit) | Impermeabiliza a madeira enterrada | Não | Não | `tinta asfaltica neutrol` |
| Parafusos M8 inox + arruelas lisa e de pressão + porcas | Painel → travessas pelos furos de fábrica de Ø 9 mm | Não | Não | 15–20 N·m · ≥ 4 pontos de fixação, 8 em lugar de muito vento · `parafuso sextavado m8 inox` |
| Parafusos passantes M10 + arruelas | Juntas travessa-moirão e diagonais | Não | Não | 8–12 |
| Eletroduto corrugado PEAD 25/32 mm + abraçadeiras nylon UV | Protege o trajeto de 6 mm²; prende as emendas MC4 embaixo do painel | Não | Não | `eletroduto corrugado pead 32mm` |

### Ferramentas e oficina

| Item | Função | Comprado | Recebido | Observações / busca |
|---|---|---|---|---|
| Alicate amperímetro digital Minipa ET-3200 | Polaridade, tensão CC, continuidade | Sim | Sim | Tensão CC até 1000 V, bip de continuidade. A garra mede só corrente CA: as correntes CC vêm da tela do controlador e do LCD da bateria. |
| Chave 13 mm, chaves de fenda/phillips, ponta Pozidriv PZ1, alicate de corte e desencapador, trena, nível, cavadeira | Montagem e estrutura (torquímetro ajuda nos 15–20 N·m). A ponta PZ1 é para os parafusos dos bornes do controlador. | — | — | |
| Tábuas de madeira no carrinho + placas não inflamáveis (bateria e controlador) | Duas tábuas lado a lado como painel vertical; placa cerâmica sob a bateria; fibrocimento, chapa de metal ou piso cerâmico atrás do controlador | Não | Não | O manual da PowMr pede superfície não inflamável atrás do controlador |

### Depois (lugar definitivo embaixo da casa)

| Item | Função | Comprado | Recebido | Observações / busca |
|---|---|---|---|---|
| Quadro de comando IP65 500 × 400 × 200 com placa de montagem | Caixa da eletrônica | Não | Não | Cemar Legrand CCP504020OP · Neobox 500x400x200 · Rohdbox 450x300x200 |
| 2 × cooler 12 V 120 mm + espuma filtro + grelhas + sílica gel | Ar filtrado entra embaixo, sai em cima (controlador aguenta ≤ 45 °C) | Não | Não | |
| Tomada de sobrepor 2P+T no escritório | Fim do trajeto do cabo PP | Não | Não | |

### Opcional, para eficiência

| Item | Função | Comprado | Recebido | Observações / busca |
|---|---|---|---|---|
| Painel 12 V com USB-C PD 100 W / USB-A + porta-fusível 20 A | Celulares, MacBook e Starlink Mini direto em 12 V | Não | Não | `tomada usb c pd 100w 12v painel` |
| Cabo CC / USB-C PD para Starlink Mini | Starlink em 12 V, inversor desligado | Não | Não | |

Também em mãos: inversor Tech One 500/1000 W de onda modificada (só luzes e emergência), as cargas (MacBook Pro, Starlink Mini, Dell 27", carregador Makita 18 V).

## 5. Plano por fase

### Fase 0 — preparação e estrutura (feito ou em andamento)

- [ ] Abra e inspecione tudo o que chegou. Guarde caixas e notas (7 dias para devolução no Mercado Livre).
- [ ] Bateria: aperte o liga/desliga, leia o LCD, confira no multímetro. Espere 13,0–13,4 V. Abaixo de 12,0 V, programe uma carga em breve.
- [ ] Inversor: leia a etiqueta (110 V ou 220 V). Meça os dois cabos que vieram: bitola, comprimento, furo do olhal.
- [ ] Meça os bornes da bateria e os furos dos olhais dos jumpers de 16 mm². Tudo que vai nos bornes precisa encaixar sem forçar.
- [ ] Leia o guia da Felicity (carga 14,4 V, corte 12 V, ≤ 150 A). Confirme os números da seção 8.
- [ ] Escolha o lugar dentro de casa. Por enquanto é o carrinho de madeira: bateria sobre uma placa não inflamável (26 kg); tábuas presas ao carrinho para o controlador (na vertical, bornes para baixo, 75 mm livres, nunca acima da bateria, com uma placa não inflamável atrás dele) e o inversor (a ventoinha dele é o único ruído; o controlador é silencioso). Calce os rodízios.
- [ ] Compre as peças "Agora". Compre o material de aterramento. Compre o material da estrutura.
- [ ] Marque o lugar do painel: voltado para o norte geográfico (bússola do celular em norte verdadeiro), sem sombra das 9h às 15h, trajeto de cabo de no máximo 15 m até o controlador.
- [ ] Cave quatro buracos de 80–100 cm. Pinte a parte enterrada com tinta asfáltica. Prume os moirões e concrete.
- [ ] Deixe o concreto curar pelo menos 7 dias antes de carregar a estrutura.
- [ ] Monte as travessas com ~20° de inclinação (10–75° permitidos; ~latitude é o ideal) com travamento em X entre os moirões. Deixe ≥ 100 mm atrás do painel e as costas abertas: painel bifacial quer luz por trás.
- [ ] Crave a haste de aterramento ao lado da estrutura.

### Fase 1 — as entregas chegam

- [ ] Painel: inspecione vidro, cantos da moldura, caixa de junção e cabos. Conte os furos de fixação e meça o espaçamento (o irmão de alumínio tem 12 × Ø 9 mm, fileiras a 1093 mm, furos a ±200, ±550 e ±700 mm do centro de cada lado longo). Anote se a moldura é metálica e onde estão marcados os furos de aterramento.
- [ ] Teste do painel ao sol: multímetro em V CC entre os dois pinos MC4. Espere 40–49 V em circuito aberto, ponta vermelha no lado + (fêmea). Dedos longe do metal.
- [ ] Controlador: abra, confirme o modelo (POW-M60-PRO) e a linha 20–80 V / 720 W na etiqueta. Não ligue nada ainda.
- [ ] Meça o trajeto real do cabo (enterrado em eletroduto ou pela parede). Ele precisa caber na extensão de 15 m com folga nas duas pontas.

### Fase 2 — fixe o painel no morro (dia sem vento, duas pessoas)

- [ ] Escolha um dia sem vento. Duas pessoas. O painel é uma vela de 33 kg.
- [ ] Cubra o vidro com papelão ou cobertor enquanto manuseia: sem luz, sem tensão, sem arco.
- [ ] Parafusos inox M8 pelos furos de fábrica com arruela lisa e de pressão, 15–20 N·m, no mínimo 4 pontos. Nunca fure a moldura; perde a garantia.
- [ ] Se a moldura for metálica, aterre-a pelos furos marcados (inox M5, cabo verde ≥ 4 mm²) até a haste.
- [ ] Encaixe a extensão nos cabos de 35 cm (cabo vermelho no cabo + do painel, o que tem trava e anel laranja), amarre as emendas MC4 na moldura, passe o par em eletroduto por baixo do painel sem nada raspando. Deixe uma curva para baixo (pingadeira) antes de entrar na parede.
- [ ] Deixe a ponta interna solta e isolada com fita. Disjuntor PV fica DESLIGADO.

### Fase 3 — montagem na bancada, dentro de casa (tudo DESLIGADO)

- [ ] Comece com tudo aberto: bateria desligada no botão dela, disjuntor PV DESLIGADO, disjuntor da bateria (63 A) DESLIGADO, chave do inversor DESLIGADA, fusível MEGA fora do porta-fusível.
- [ ] Fixe o quadro DIN, o controlador e o inversor na vertical nas tábuas presas ao carrinho, com a placa não inflamável atrás do controlador. Bateria sobre a placa cerâmica, bornes acessíveis, não embaixo do controlador.
- [ ] Controlador ↔ bateria: cabo solar de 6 mm² vermelho do BAT+ do controlador até um polo do disjuntor CC de 63 A, depois desse polo até o + da bateria; 6 mm² preto do BAT− do controlador até o outro polo, depois até o − da bateria. No máximo 50 cm por cor no total. Ilhós no disjuntor, olhais M8 nos bornes da bateria, ilhós ou fio nu no controlador com todos os fios dentro e bem apertados.
- [ ] Bateria ↔ inversor: cabo Felicity de 35 mm² preto, bateria − → inversor −. Positivo: bateria + → cabo Felicity de 35 mm² vermelho → porta-fusível MEGA (fusível de 100 A ainda fora) → jumper de 16 mm² → inversor +. Cabo vermelho: garfo na bateria, olhal no porta-fusível. Cabo preto: olhal na bateria, garfo no inversor. No porta-fusível cada olhal fica direto sobre a lâmina do fusível; garfos encaixados por inteiro com uma arruela por cima.
- [ ] PV: vermelho do painel → borne de cima do disjuntor marcado +; preto → borne de cima marcado −, ilhós empurrados até o fundo. Parte de baixo do disjuntor → jumpers de 6 mm² com ilhós → PV+ / PV− do controlador.
- [ ] Multímetro antes de apertar: bateria ≈ 13 V com a ponta vermelha no +; entrada do disjuntor PV 40–49 V com a vermelha no + (ao sol).
- [ ] Aperte firme todas as porcas dos bornes com a chave de 13 mm. Puxe cada fio nos bornes de aperto para testar.

### Fase 4 — primeira ligação: veja a seção 6

### Fase 5 — operação diária

- Noite: chave do inversor DESLIGADA. Os dois disjuntores ficam armados para o controlador nunca ver PV sem bateria.
- Manhã: inversor LIGADO.
- Semanal: toque os terminais após uma carga pesada (morno é normal, quente não), limpe o painel, confira o registro de kWh do controlador.
- Depois da primeira semana: reaperte as porcas dos bornes e os bornes de bateria do controlador.

### Fase 6 — lugar definitivo embaixo da casa (depois)

- Caixa IP65 500 × 400 × 200 para controlador, inversor e quadro DIN; bateria fora da caixa, sobre um bloco, em lugar seco.
- Ventoinhas com filtro: ar entra embaixo de um lado, sai em cima do outro. Sílica gel dentro. Graxa dielétrica nos bornes da bateria. O controlador aguenta ambiente de até 45 °C.
- PP 2 × 2,5 mm² do inversor até uma tomada na parede do escritório. Filtro de linha com DPS na mesa.
- DPS CC no quadro DIN, ligado à haste de aterramento.

## 6. Ordem da primeira ligação (a regra que salva o controlador)

1. Bateria LIGADA no botão dela. Arme o disjuntor da bateria (63 A). A tela do controlador acende e mostra sistema de 12 V.
2. Configure o perfil USER: boost 14,4 V, flutuação 13,8 V, reconexão 12,6 V, desconexão 11,5 V (seção 8).
3. Arme o disjuntor PV com luz do dia. Aparecem a tensão PV e a corrente de carga; a corrente da bateria fica positiva.
4. Encaixe o fusível MEGA (uma faísca pequena é normal: capacitores do inversor). Inversor LIGADO sem nada conectado. Meça a tomada: 110/127 V ou 220 V.
5. Conecte a extensão. Acrescente as cargas uma por vez: Starlink → MacBook → monitor. Observe a corrente no controlador e a ventoinha do inversor.
6. Rode um dia inteiro. A corrente de carga ao meio-dia deve ficar em 35–50 A com sol forte; a bateria chega a 14,4 V e depois flutua em 13,8 V. Se o inversor alarmar sobretensão perto de 14,4 V, ajuste o boost para 14,2 V.
7. Depois de uma semana: reaperte as porcas dos bornes e os bornes de bateria do controlador, e toque os terminais após uma carga pesada.

Desligamento para manutenção: inversor DESLIGADO → disjuntor PV DESLIGADO → disjuntor da bateria (63 A) DESLIGADO → botão da bateria. Ligar é o inverso. Toda noite, só a chave do inversor.

## 7. Regras de ouro

1. **Bateria primeiro, painel por último.** PV num controlador sem bateria destrói o controlador (o manual da PowMr diz isso em maiúsculas). Desligar é o inverso.
2. **Nunca abra um MC4 ao sol.** 49 V CC faz arco. Desligue o disjuntor PV ou cubra o vidro antes.
3. **Disjuntores ficam armados à noite.** A chave do inversor é o único liga/desliga diário.
4. Olhal nos bornes rosqueados, ilhós nos bornes de aperto (fio nu só onde o ilhós não couber). Nada de fio enrolado, nada de jacaré.
5. Vermelho = +, preto = −. Meça a polaridade antes de apertar qualquer coisa. O disjuntor PV é polarizado.
6. Curto e grosso: bateria ↔ inversor em um jumper de 30 cm e nos cabos Felicity de 35 mm²; controlador → bateria no cabo solar de 6 mm², ≤ 50 cm por polo.
7. Fusível no positivo da bateria, a até 30 cm do borne.
8. Controlador na vertical, bornes para baixo, 75 mm livres em todos os lados, nunca acima da bateria. Inversor em pé com espaço para a ventoinha.
9. Duas pessoas carregam o painel. Sem vento. Vidro coberto. Parafusos a 15–20 N·m pelos furos de fábrica.
10. Aterre antes do primeiro dia de sol: haste cravada, moldura aterrada se for metálica, DPS ligado à haste quando instalar.

## 8. Ajustes do controlador — perfil USER (LiFePO4 12 V)

O preset de lítio L04 da PowMr faz boost a 14,5 V, acima do máximo de 14,4 V do guia da Felicity, então use USER. A PowMr exige boost > flutuação > reconexão > desconexão.

| Ajuste | Valor | Observação |
|---|---|---|
| Tipo de bateria | USER | Preset L04 = 14,5 / 13,8 / 11,2 / 12,0 V |
| Tensão do sistema | 12 V, manual | Não confie na detecção automática com lítio |
| Tensão de boost / absorção | 14,4 V | Tensão máxima de carga da Felicity; 14,2 V se o Knup alarmar sobretensão |
| Duração do boost | 30 min | Fixa no algoritmo de 3 estágios da PowMr |
| Tensão de flutuação | 13,8 V | Padrão de lítio da PowMr; a Felicity lista 14,4 V, 13,8 V é mais suave e ainda enche |
| Reconexão por baixa tensão | 12,6 V | Só a saída LOAD |
| Desconexão por baixa tensão | 11,5 V | Só a saída LOAD; o corte recomendado pela Felicity é 12 V; o BMS protege o pack |
| Corrente máxima de carga | 60 A | A bateria aceita ≤ 150 A |
| Equalização | nenhuma | Não existe no USER; nunca para LiFePO4 |
| Compensação de temperatura | nenhuma | Sem sensor externo neste modelo; não carregue lítio abaixo de 0 °C |
| Capacidade da bateria | 280 Ah | Para a estimativa de SOC, se pedir |

## 9. Conferir quando as caixas chegarem

- Painel: Voc / Isc na etiqueta; material da moldura (metal ou composto); quantidade e espaçamento dos furos; gênero dos MC4; comprimento dos cabos.
- Controlador: faixa PV e potência máxima na etiqueta; bornes BAT: 6 mm² entra justo (conferido em 2026-11-17).
- Bateria: rosca dos bornes; tensão e SOC na chegada; comprimento e furo do olhal dos cabos de 35 mm².
- Inversor: tensão de saída na etiqueta; rosca dos bornes; consumo em repouso (inversor ligado, sem carga, leia os ampères no controlador).
- Jumpers: furo do olhal.
- Local: trajeto do cabo painel → controlador (m); latitude e inclinação construída (°).

## 10. Balanço de energia (dia típico, aproximado)

| Item | W | h/dia | Wh |
|---|---|---|---|
| Starlink Mini | 30 | 10 | 300 |
| MacBook Pro | 45 | 10 | 450 |
| Monitor Dell 27" | 25 | 8 | 200 |
| Carregador Makita | 60 | 1 | 60 |
| Celulares, headset, caixa de som | 15 | 8 | 120 |
| Inversor em repouso | 12 | 12 | 144 |
| **Consumo diário** | | | **≈ 1.270 Wh** |

Geração diária: 630 W × 4,5 horas de sol pleno × 0,75 de perdas ≈ 2.100 Wh (o Brasil vai de 4,2 a 5,8 HSP por estado; ganho bifacial traseiro não contado; o controlador limita o PV a 720 W de qualquer forma). Bateria utilizável: 3.600 × 0,9 ≈ 3.240 Wh → ≈ 2,5 dias de trabalho sem sol, ≈ 17 h com tudo ligado ao mesmo tempo (~190 W). A página interativa deixa editar todos os números.

## 11. Expansão futura (restrições para lembrar)

- Mais armazenamento: só packs Felicity 12 V idênticos em paralelo (até 16). Série não é documentada; trate como não suportado.
- Mais painéis em 12 V: não. A faixa de 12 V do controlador é 20–80 V e 720 W; um segundo painel de 630 W em série (98 V) ou em paralelo (1260 W) fica fora da faixa. Um segundo painel significa um sistema separado.
- Geladeira / freezer: sistema separado em 24/48 V, ou uma geladeira inverter. Não no Knup de 1000 W.
- Pule o inversor nas cargas pequenas: um painel USB-C PD de 12 V com fusível alimenta celulares, o MacBook e o Starlink Mini direto.
- Tech One de onda modificada: só luzes e emergência.
- Monitor próprio em tempo real (depois): um ESP32 lendo um PZEM-017 no cabo do painel (um por painel) e um INA226 com shunt de 200 A no negativo da bateria, publicando pelo Wi-Fi para um aplicativo próprio. Cerca de R$ 250–400 em peças, R$ 100–150 por painel a mais (estimativas, sem conferir anúncios). Opção pronta para a metade da bateria: Junctek KG140F. Resolver antes: se o PowMr tem negativo comum entre painel e bateria, e o parafuso do shunt contra os olhais M8. Peças e desenho: `solar-resumo.html#futuro`.

## 12. Alertas e pendências

1. **Disjuntor da bateria:** o CC de 63 A bipolar chegou (2026-11-21) e está no quadro DIN; ele substitui o Fame FNH NEMA 60 A, que é só CA (240 V~) e não tem nenhum valor em CC na literatura da Fame. Confira se a frente diz CC (DC) e 63 A; vermelho por um polo, preto pelo outro; se houver + e − marcados, o vermelho passa pelo polo +. O Fame fica de reserva.
2. **Corte por sobretensão do Knup 14,8 ± 0,5 V:** carregar a 14,4 V pode desarmá-lo ao meio-dia. Se alarmar, ajuste o boost para 14,2 V. Confirme também o modelo: KP-584 é 110 V, KP-584A é 220 V.
3. **Cabos do painel têm só 35 cm (4 mm²):** as emendas MC4 ficam logo embaixo do painel; amarre-as na moldura. A moldura CB consta como "black composite" e um distribuidor a lista como fibra de vidro, embora na peça pareça metálica. Olhe a borda interna de um furo de fixação: metal aparente pede aterramento no furo pequeno do meio de um lado longo; fibras significam que não há o que aterrar nem material de aterramento para comprar.
4. **Bornes M8; terminais garfo no inversor:** os bornes da bateria, os do inversor e todos os cabos com olhal são M8 (conferido). Os cabos Felicity terminam em garfo no lado do inversor: encaixe inteiro, arruela por cima, aperto firme, nova conferência depois da primeira semana.
5. **Teto de PV do controlador 720 W em 12 V:** o painel é 630 W nominais; o ganho bifacial numa encosta é pequeno (chão claro ajuda, mas não coloque refletores). O controlador simplesmente limita em 60 A.
6. **Jumpers 16 mm² (30 cm):** um vai de porta-fusível MEGA → inversor +, o outro fica de reserva. Servem nas cargas reais (10–25 A), e são o motivo de o fusível ser de 100 A; o segundo fusível de 100 A e o segundo porta-fusível ficam de reserva.
7. **Controlador → bateria em 6 mm²:** os bornes de bateria do controlador aceitam no máximo 6 mm² (conferido na peça), então 16 mm² está descartado. Use o cabo solar de 6 mm² NBR 16612, no máximo 50 cm por polo, para os 45–50 A que o único painel consegue entregar. O ponto fraco é o borne: todos os fios dentro, aperto firme, reaperto depois do primeiro dia e da primeira semana, toque nos bornes ao meio-dia nos primeiros dias de sol. Nunca use um disjuntor menor que o CC de 63 A: um menor que desarme ao sol deixa o controlador no painel sem bateria.
8. **Cabos do Knup:** uns 30 cm, sem marcação, parecem de 6–10 mm². Finos demais atrás de um fusível de 100 A: só reserva.
9. **Cabo PV, 15 m de 6 mm²:** queda ≈ 1,5 V (3,7 %), aceita. Acima de uns 18 m, suba para 10 mm². O cabo vermelho precisa terminar no MC4 liso.
10. **Carrinho de madeira:** o guia da Felicity pede para não montar a bateria sobre material de construção inflamável, e o manual da PowMr pede superfície não inflamável atrás do controlador. Placa cerâmica sob a bateria; fibrocimento, chapa de metal ou piso cerâmico atrás do controlador. Rodízios calçados, cabos PV e CA presos ao carrinho.
11. **"PV awake wire" da Felicity:** o guia diz que um sistema off-grid carregado só por painéis precisa dele ligado ao MPPT (pinos 1 e 2 do RJ45, Trigger GND / VCC), não informa a tensão e não o lista na caixa. Pergunte à Felicity ou ao vendedor antes de ligar qualquer coisa no RJ45.
12. **Estrutura como ficou (fotos de 2026-11-17):** calços de madeira, nenhum parafuso visível, pontas dos moirões acima do vidro. Confirme a fixação pelos furos de fábrica ou com grampos na moldura, e corte as pontas dos moirões abaixo do plano do vidro.
13. **Medição:** Minipa ET-3200. Só tensão CC e continuidade; a garra mede corrente CA. As correntes CC são lidas na tela do controlador e no LCD da bateria.

## 13. Fontes

- Datasheet Helius HMB132T12R-630CB: https://he-solar.com/wp-content/uploads/2026/02/English_Datasheet-HMB132T12R-CB.pdf
- Manual de instalação Helius (fixação, torque, aterramento): https://cdn2.cardume.digital/public/sites/sunodistribuidora/files/posts/312/manual-hmb132t12r-610hl-bifacial-n-type-610wppdf-6909ebc6299b3.pdf
- Manual PowMr POW-M60-PRO: https://cdn.shopify.com/s/files/1/0746/0415/1079/files/POW-M60-PRO_User_Manual_V1.4.0327.pdf
- Guia do usuário Felicity FLA12280-EU: https://doc.felicitysolar.com/manual/Lithium-battery/FLA12280-EU/FLA12280-EU%20User%20Guide%20-%20EN.pdf
- Knup KP-584 (110 V) / KP-584A (220 V): https://www.dgtec.com.br/energia-solar/inversor-off-grid/inversor-onda-senoidal/inversor-1000w-12v-110v-onda-senoidal-pura-kp-584-knup
- Catálogo Fame FNH: https://api.fame.com.br/uploads/disjuntor_nema_fnh_2019_3f91ed056c.pdf
- Horas de sol pleno por estado (atlas do INPE, fonte secundária): https://www.custosolar.com/blog/irradiacao-solar-por-estado/

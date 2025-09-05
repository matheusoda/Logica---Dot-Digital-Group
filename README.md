# Desafio de Lógica - Dot Digital Group

Este projeto consiste em um programa de linha de comando (modo **Shell**) desenvolvido em **Node.js** que desenha pirâmides de acordo com as opções fornecidas pelo usuário.

---

## Funcionalidades

- O usuário informa:
  - **Altura** (quantas linhas) da pirâmide
  - **Caractere** que será utilizado para desenhar a pirâmide
  - **Quantidade de pirâmides** na mesma linha (1, 2 ou 3)
  - **Orientação** da pirâmide: normal ou invertida
- Após exibir a(s) pirâmide(s), o programa apresenta o **total de linhas**.
- Caso o usuário escolha mais de 1 pirâmide:
  - A pirâmide da **esquerda** ficará invisível (espaçada).
  - Isso respeita a regra de que "dois corpos não ocupam o mesmo lugar no espaço".

---

## Pré-requisitos

- Node.js **>= 20.19**
- npm (instalado junto com o Node)

---


## Estrutura do Projeto
```bash
logica-dotdigital/
├─ index.js # Código principal da pirâmide
├─ README.md # Documentação do desafio
└─ package.json # Caso queira inicializar com npm init (opcional)
```


---

## Como Rodar o Projeto

1. **Clone ou descompacte** o projeto em uma pasta local.

2. Acesse a pasta do projeto no terminal:
```bash
cd logica-dotdigital
  ```

3. Execute o programa:
```bash
node piramide.js
```

4. O programa fará perguntas no terminal, por exemplo:
```bash
Altura da pirâmide: 4
Caractere da pirâmide: *
Quantas pirâmides na mesma linha (1,2,3)? 2
Pirâmide normal ou invertida? (n/i): n
```

5. Saída esperada:
```bash
   *     * 
  ***   ***
 ***** *****
*************

Total de linhas: 8

```


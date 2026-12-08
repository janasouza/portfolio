import './App.css'

function App() {
  return (
    <main className="page">
      <header className="intro">
        <p className="eyebrow">Product Design</p>
        <h1>Desenhar produto é decidir, não decorar</h1>
        <p className="lead">
          Product design é o trabalho de transformar um problema confuso em uma
          solução que as pessoas conseguem usar — e que o negócio consegue
          sustentar. Está mais perto de uma sequência de decisões bem informadas
          do que de uma tela bonita no fim do processo.
        </p>
      </header>

      <section className="blocks">
        <article>
          <h2>Entender antes de propor</h2>
          <p>
            Toda solução carrega uma hipótese sobre quem vai usá-la. Pesquisa,
            dados de uso e conversas com quem opera o produto servem para tornar
            essa hipótese explícita, em vez de deixá-la escondida dentro de um
            layout.
          </p>
        </article>

        <article>
          <h2>Fluxo antes de interface</h2>
          <p>
            A maior parte dos problemas de usabilidade nasce em decisões de
            fluxo: quantas etapas existem, o que o sistema pede e quando ele
            responde. Resolver isso primeiro faz com que a interface seja
            consequência, e não remendo.
          </p>
        </article>

        <article>
          <h2>Estados fazem parte do design</h2>
          <p>
            Vazio, carregando, erro, sem permissão, offline. São eles que
            definem a experiência real, já que o caminho feliz é só uma das
            possibilidades que a pessoa vai encontrar.
          </p>
        </article>

        <article>
          <h2>Consistência é escala</h2>
          <p>
            Um design system não existe para padronizar o visual, mas para
            reduzir o custo de cada decisão futura. Quando os padrões estão
            claros, o time gasta energia no que ainda não foi resolvido.
          </p>
        </article>

        <article>
          <h2>Medir o que foi entregue</h2>
          <p>
            Entregar não é o fim do trabalho. Acompanhar adoção, conclusão de
            tarefa e os pontos onde as pessoas desistem é o que separa uma
            decisão de design de um palpite bem apresentado.
          </p>
        </article>
      </section>
    </main>
  )
}

export default App

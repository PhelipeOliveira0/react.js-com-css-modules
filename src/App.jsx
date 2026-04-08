import {Aside} from "./components/Aside"
import Card from "./components/Card"
import { Container } from "./components/Container"
import { DailyBudget } from "./components/DailyBudget"
import { Main } from "./components/Main"
import { SavingsStatus } from "./components/SavingsStatus"
import { SearchInput } from "./components/SearchInput"
import { Typography } from "./components/Typography"
import styles from './app.module.css';
import { Transaction } from "./components/Transaction"
import { Bills } from "./components/Bills"
import { BillsItem } from "./components/BillsItem"

function App() {

  return (
    <Container>
      <Aside/>
      <Main>
        <div className={styles.container}>
          <SearchInput/>
          <div>
            <Typography variant='h1'>Olá, usuario!</Typography>
            <Typography variant='body'>Veja como estão suas finanças hoje.</Typography>
          </div>
          <section className={styles.grid}>
            <Card>
              <Card.Header>
                Orçamento diario disponivel:
              </Card.Header>
              <Card.Body>
                <DailyBudget value="200.00"/>
            </Card.Body>
            </Card>
            <Card>
              <Card.Header>
                Progresso da meta financeira
              </Card.Header>
              <Card.Body>
                <SavingsStatus percent="50"/>
            </Card.Body>
            </Card>
            <Card>
              <Card.Header>
                Movimentação financeira
              </Card.Header>
              <Card.Body>
                <Transaction/>
            </Card.Body>
            </Card>
            <Card>
              <Card.Header>
                Minhas contas
              </Card.Header>
              <Card.Body>
                <Bills/>
            </Card.Body>
            </Card>
          </section> 
        </div>
      </Main>
    </Container>
  )
}

export default App

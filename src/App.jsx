import {Container} from "./components/Container"
import {MainForm} from "./components/MainForm"
import {DefaultInput} from "./components/DefaultInput"
import {DefaultButton} from "./components/DefaultButton"

import { Mail, Lock } from "lucide-react"

export function App() {
  return (
    <Container>

      <MainForm>

        <DefaultInput
          type="email"
          placeholder="Digite seu email"
          icon={Mail}
        />

        <DefaultInput
          type="password"
          placeholder="Digite sua senha"
          icon={Lock}
        />

        <DefaultButton />

      </MainForm>

    </Container>
  )
}
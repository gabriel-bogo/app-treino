import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './app/App'
import { ProtecaoErro } from './components/ProtecaoErro'
import { acompanharTemaDoSistema, aplicarTema } from './app/tema'
import { pedirArmazenamentoPersistente } from './app/plataforma'
import { obterConfiguracoes } from './db/banco'
import { corrigirDeslocamentoDoTeclado } from './app/rolagem'
import { corrigirAlvosDaFaixaAntiga } from './db/progressao'

aplicarTema()
corrigirDeslocamentoDoTeclado()
acompanharTemaDoSistema()
// Seção 2 (iPhone): pedir armazenamento persistente para o navegador não apagar os dados.
void pedirArmazenamentoPersistente()
// Cria as configurações padrão (data do primeiro uso, usada no lembrete de backup).
void obterConfiguracoes().then(() => corrigirAlvosDaFaixaAntiga())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProtecaoErro>
      <App />
    </ProtecaoErro>
  </StrictMode>,
)

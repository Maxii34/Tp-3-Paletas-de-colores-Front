import { Inicio } from "./components/pages/Inicio"
import { Footer } from "./components/shared/Footer"
import { Menu } from "./components/shared/Menu"

function App() {

  return (
    <>
      <Menu />
      <main className="container mx-auto px-4">
        <Inicio />
      </main>
      <Footer />
    </>
  )
}

export default App

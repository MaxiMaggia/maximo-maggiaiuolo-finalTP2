import express from 'express'
import RouterSensores from './router/sensores.js'

class Server {
  #port
  #routerSensores

  constructor(port) {
    this.#port = port
    this.#routerSensores = new RouterSensores().config()
  }

  start() {
    const app = express()

    app.use(express.json())
    app.use(express.urlencoded({ extended: true }))

    app.use('/', this.#routerSensores)

    const server = app.listen(this.#port, () =>
      console.log(`Servidor escuchando en http://localhost:${this.#port}`)
    )
    server.on('error', (err) => console.log(`Error en servidor: ${err.message}`))
  }
}


export default Server
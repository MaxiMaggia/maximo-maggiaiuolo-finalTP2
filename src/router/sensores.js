import express from 'express'
import Controlador from '../controlador/sensores.js'

class RouterSensores {
  #controlador

  constructor() {
    this.#controlador = new Controlador()
  }

  config() {
    const router = express.Router()

    router.post('/lecturas', this.#controlador.recepcionLectura)

    router.get('/sensores', this.#controlador.listarSensores)

    return router
  }
}


export default RouterSensores
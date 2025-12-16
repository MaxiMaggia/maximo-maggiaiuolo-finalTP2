import Servicio from '../servicio/sensores.js'

class Controlador {
  #servicio

  constructor() {
    this.#servicio = new Servicio()
  }

  recepcionLectura = async (req, res) => {
    try {
      const datos = req.body
      const lecturaProcesada = await this.#servicio.procesarLectura(datos)
      res.json(lecturaProcesada)
    } catch (error) {
      res.status(500).json({ errorMsg: error.message })
    }
  }

  listarSensores = async (req, res) => {
    try {
      const sensores = await this.#servicio.obtenerSensores()
      res.json(sensores)
    } catch (error) {
      res.status(500).json({ errorMsg: error.message })
    }
  }
}


export default Controlador

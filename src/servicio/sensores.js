import Factory from '../modelo/DAOs/sensoresFactory.js'
import config from '../config.js'

class Servicio {
  #dao

  constructor() {
    this.#dao = Factory.get(config.MODO_PERSISTENCIA)
  }

  procesarLectura = async (datos) => {
    this.#validarDatos(datos)

    const alerta = this.#evaluarAlerta(datos.tipo, datos.valor)

    const lecturaConAlerta = {
      ...datos,
      alerta: alerta 
    }

    await this.#dao.guardarLectura(lecturaConAlerta)

    return lecturaConAlerta
  }

  obtenerSensores = async () => {
    return await this.#dao.obtenerSensores()
  }


  #validarDatos = (d) => {
    const regexId = /^[a-zA-Z0-9]{8}$/
    if (!d.id || !regexId.test(d.id)) {
      throw new Error('El ID debe tener 8 caracteres alfanuméricos')
    }

    if (d.valor === undefined || typeof d.valor !== 'number' || isNaN(d.valor)) {
      throw new Error('El valor debe ser numérico')
    }

    const tiposPermitidos = ['TEMPERATURA', 'HUMEDAD', 'CO2']
    if (!tiposPermitidos.includes(d.tipo)) {
      throw new Error('Tipo de sensor inválido. Debe ser TEMPERATURA, HUMEDAD o CO2')
    }

    if (!d.timestamp || typeof d.timestamp !== 'string') {
      throw new Error('El timestamp es inválido')
    }
  }

  #evaluarAlerta = (tipo, valor) => {
    let msg = null

    switch (tipo) {
      case 'TEMPERATURA':
        if (valor > 35) msg = 'TEMPERATURA alta'
        break
      case 'HUMEDAD':
        if (valor < 20) msg = 'HUMEDAD baja'
        break
      case 'CO2':
        if (valor > 1000) msg = 'CO2 alto'
        break
    }
    return msg
  }
}


export default Servicio

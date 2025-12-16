class SensoresMem {
    #sensores = []
  
    constructor() {
      this.#sensores = []
    }
  
    obtenerSensores = async () => {
      return [...this.#sensores]
    }
  
    guardarLectura = async (lectura) => {
      const index = this.#sensores.findIndex(s => s.id === lectura.id)
  
      if (index !== -1) {
        this.#sensores[index] = lectura
      } else {
        this.#sensores.push(lectura)
      }
      return lectura
    }
  }
  
  
  export default SensoresMem

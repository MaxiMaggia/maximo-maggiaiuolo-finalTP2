import DaoMem from './sensoresMem.js'

class SensoresFactory {
  static get(modo) {
    switch (modo) {
      case 'MEM':
        console.log('*** Persistencia: Memoria ***')
        return new DaoMem()
      default:
        console.log('*** Persistencia: Memoria (Default) ***')
        return new DaoMem()
    }
  }
}


export default SensoresFactory

// Clase base con un método genérico
class Animal {
  sonar(): void {
    console.log("Algún sonido genérico...");
  }
}

// Clase Perro que sobrescribe el método sonar
class Perro extends Animal {
  override sonar(): void {
    console.log("El perro dice: ¡Guau!");
  }
}

// Clase Gato que sobrescribe el método sonar
class Gato extends Animal {
  override sonar(): void {
    console.log("El gato dice: ¡Miau!");
  }
}

// Pruebas del polimorfismo
const perro: Animal = new Perro();
const gato: Animal = new Gato();

perro.sonar(); // El perro dice: ¡Guau!
gato.sonar();  // El gato dice: ¡Miau!

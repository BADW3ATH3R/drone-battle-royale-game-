class Gunner {
    constructor(name) {
        this.name = name;
        this.type = 'Gunner';
    }
    attack() {
        console.log(`${this.name} attacks with a gun!`);
    }
}

class Healer {
    constructor(name) {
        this.name = name;
        this.type = 'Healer';
    }
    heal() {
        console.log(`${this.name} heals an ally!`);
    }
}

class Missile {
    constructor(name) {
        this.name = name;
        this.type = 'Missile';
    }
    launch() {
        console.log(`${this.name} launches a missile!`);
    }
}
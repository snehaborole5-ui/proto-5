function extend(Child, Parent) {
    Child.prototype = Object.create(Parent.prototype);
    Child.prototype.constructor = Child;
}

function Character(name, health) {
    this.name = name;
    this.health = health;
}

Character.prototype.status = function() {
    console.log(this.name + " Health: " + this.health + "%");
};

function Enemy(name, health, damagePower) {
    Character.call(this, name, health);
    this.damagePower = damagePower;
}

extend(Enemy, Character);

Enemy.prototype.attack = function() {
    console.log(this.name + " attacks with " + this.damagePower + " power!");
};

let boss = new Enemy("Dragon", 100, 25);
boss.status();
boss.attack();
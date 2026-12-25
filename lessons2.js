// Course content, part 2. Same format as lessons1.js.
{
const R = String.raw;
// Several top-level classes, then Main with the given main body.
const C = (classes, main, imports = "") => (imports ? imports.trim() + "\n\n" : "") + classes.trim() + "\n\n" + M(main);
const SCAN = "import java.util.Scanner;", UTIL = "import java.util.*;";
const IN = "Scanner in = new Scanner(System.in);\n";

unit("Objects", "The heart of Java: design your own types.");

L({ id: "classes", title: "Classes and objects", x: `
Until now you used types that Java gave you, like int and String. Now you will make your own.

A **class** is a plan. An **object** is a real thing made from that plan. One plan for an enemy can make 100 enemies.

| class Enemy {
|     int health = 30;
|
|     void hit(int damage) {
|         health -= damage;
|     }
| }

A class has two kinds of things:

- **Fields:** what it knows. Here, [[health]]
- **Methods:** what it can do. Here, [[hit]]

The word [[new]] makes an object:

| Enemy slime = new Enemy();
| Enemy ghost = new Enemy();
| slime.hit(10);
| System.out.println(slime.health);   // 20
| System.out.println(ghost.health);   // 30

Each enemy has its own health, so hitting one does not hurt the other. There is no [[static]] here, because [[hit]] belongs to one enemy.

**Two names, one object.** The variable does not hold the enemy itself. It holds its address, called a **reference**. If you write [[b = a]], both names lead to the **same** enemy. Hurt one, and you hurt "both".

[[null]] means "no object here". If you call a method on null, the program crashes with [[NullPointerException]].`,
  e: C(R`class Enemy {
    String name;
    int health = 100;

    void hit(int damage) {
        health -= damage;
        System.out.println(name + " has " + health);
    }
}`, R`
Enemy slime = new Enemy();
slime.name = "Slime";
Enemy bat = new Enemy();
bat.name = "Bat";

slime.hit(30);
bat.hit(5);

Enemy same = slime;
same.hit(10);
System.out.println(slime.health);`),
  q: [["What is the difference between a class and an object?", "A class is the blueprint, an object is built from it", ["They are the same", "An object contains classes"], "One Enemy class can create thousands of Enemy objects."],
    ["After Enemy b = a; b.health = 0; what is a.health?", "0", ["Unchanged", "null"], "Both variables point to the same object."]],
  k: { d: "Write a class [[Counter]] with an int field [[value]] and methods [[up()]], which adds 1, and [[reset()]], which sets it to 0.", s: C("// write the Counter class here", R`Counter a = new Counter();
Counter b = new Counter();
a.up();
a.up();
b.up();
System.out.println(a.value + " " + b.value);
a.reset();
System.out.println(a.value + " " + b.value);`),
    a: C(R`class Counter {
    int value;

    void up() {
        value++;
    }

    void reset() {
        value = 0;
    }
}`, R`Counter a = new Counter();
Counter b = new Counter();
a.up();
a.up();
b.up();
System.out.println(a.value + " " + b.value);
a.reset();
System.out.println(a.value + " " + b.value);`), t: [["", "2 1\n0 1"]], h: "Int fields start at 0 by themselves. Write class Counter { ... } above Main." } });

L({ id: "constructors", title: "Constructors and this", x: `
A **constructor** is a special method that runs when you write [[new]]. Its job is to give the new object its first values.

| class Hero {
|     String name;
|     int speed;
|
|     Hero(String name, int speed) {
|         this.name = name;
|         this.speed = speed;
|     }
| }

You can recognize it easily: it has the **same name as the class**, and no type before it, not even void.

**What is [[this]]?** It means "this object". Here there are two things called name: the field and the parameter. [[this.name]] is the field, and [[name]] alone is the value that came in. So [[this.name = name;]] means: put the value I got into my own field.

| Hero h = new Hero("Noa", 7);
| System.out.println(h.name);   // Noa

If you do not write a constructor, Java gives you an empty one for free. Once you write your own, the free one is gone.

You can write a few constructors with different parameters. One can call another with [[this(...)]].`,
  e: C(R`class Car {
    String model;
    int speed;

    Car(String model, int speed) {
        this.model = model;
        this.speed = speed;
    }

    Car(String model) {
        this(model, 100);
    }

    void show() {
        System.out.println(model + " goes " + speed);
    }
}`, R`
new Car("Comet", 220).show();
new Car("Turtle").show();`),
  q: [["What does this.speed mean?", "The field of the current object", ["The parameter", "A static value"], "this is the object the code is running on."],
    ["How do you recognize a constructor?", "Same name as the class, no return type", ["It is called main", "It returns void"], "If you add void, it becomes a normal method."]],
  k: { d: "Write a class [[Rectangle]] with a constructor that takes a width and a height, and methods [[area()]] and [[perimeter()]] that return ints.", s: C("// write the Rectangle class here", IN + R`Rectangle r = new Rectangle(in.nextInt(), in.nextInt());
System.out.println(r.area());
System.out.println(r.perimeter());`, SCAN),
    a: C(R`class Rectangle {
    int width, height;

    Rectangle(int width, int height) {
        this.width = width;
        this.height = height;
    }

    int area() {
        return width * height;
    }

    int perimeter() {
        return 2 * (width + height);
    }
}`, IN + R`Rectangle r = new Rectangle(in.nextInt(), in.nextInt());
System.out.println(r.area());
System.out.println(r.perimeter());`, SCAN), t: [["3 4", "12\n14"], ["10 1", "10\n22"]], h: "Forgetting this. leaves the fields at 0: width = width only sets the parameter to itself." } });

L({ id: "encapsulation", title: "private, getters and setters", x: `
Imagine a bank account where any code can write [[account.balance = -500;]]. That would be bad. We want to protect the field.

Write [[private]] before a field, and only code **inside the same class** can touch it.

| class Battery {
|     private int level = 50;
|
|     public int getLevel() {
|         return level;
|     }
|
|     public void charge(int amount) {
|         if (amount > 0) level = Math.min(100, level + amount);
|     }
| }

Other code must use the [[public]] methods, and those methods can check the value first. Here the level can never go above 100. Hiding the fields and giving safe methods is called **encapsulation**.

- A method that only **reads** a field is called a **getter**, like [[getLevel()]]
- A method that **changes** a field after a check is called a **setter**, like [[setName(...)]]

You do not need a setter for everything. A bank account needs deposit and withdraw, not setBalance.

A good habit: make every field private.`,
  e: C(R`class Player {
    private int health = 100;

    public int getHealth() {
        return health;
    }

    public void damage(int amount) {
        if (amount < 0) return;
        health = Math.max(0, health - amount);
    }
}`, R`
Player p = new Player();
p.damage(70);
p.damage(-999);
p.damage(50);
System.out.println(p.getHealth());
// p.health = 500;   <- remove the slashes to see the error`),
  q: [["Who can use a private field?", "Only code in the same class", ["Any class", "Only main"], "That is why the class can guarantee its own rules."],
    ["What is the main benefit of encapsulation?", "Invalid values can be blocked in one place", ["The program runs faster", "Less typing"], "Every change must go through your checks."]],
  k: { d: "Write a class [[Account]] with a private int balance and methods [[deposit(int)]], [[withdraw(int)]] and [[getBalance()]]. Ignore deposits of 0 or less. [[withdraw]] returns true if it worked, and false if the amount is 0 or less or more than the balance.", s: C("// write the Account class here", R`Account a = new Account();
a.deposit(100);
a.deposit(-50);
System.out.println(a.withdraw(30));
System.out.println(a.withdraw(500));
System.out.println(a.withdraw(-5));
System.out.println(a.getBalance());`),
    a: C(R`class Account {
    private int balance;

    public void deposit(int amount) {
        if (amount > 0) balance += amount;
    }

    public boolean withdraw(int amount) {
        if (amount <= 0 || amount > balance) return false;
        balance -= amount;
        return true;
    }

    public int getBalance() {
        return balance;
    }
}`, R`Account a = new Account();
a.deposit(100);
a.deposit(-50);
System.out.println(a.withdraw(30));
System.out.println(a.withdraw(500));
System.out.println(a.withdraw(-5));
System.out.println(a.getBalance());`), t: [["", "true\nfalse\nfalse\n70"]], h: "Check for the bad cases first and return false. Then change the balance and return true.", need: ["private\\s+int", "Make the balance private."] } });

L({ id: "static", title: "static", x: `
Normally each object has its own fields. 50 players have 50 names.

[[static]] means: this belongs to the **class**, not to one object. There is only **one**, and everyone shares it.

| class Player {
|     static int count = 0;
|     String name;
|
|     Player(String name) {
|         this.name = name;
|         count++;
|     }
| }

| new Player("Noa");
| new Player("Dan");
| System.out.println(Player.count);   // 2

You use it with the name of the class: [[Player.count]].

A **static method** also needs no object. [[Math.max(3, 8)]] is one. You never write new Math.

This explains main. Java runs main before any object exists, so main must be static.

It also explains a common error. A static method cannot use a normal field like [[name]], because it does not know **whose** name you mean.

For a value that never changes, use both words: [[static final double GRAVITY = 9.8;]]`,
  e: C(R`class Player {
    static int count = 0;
    static final int MAX = 4;
    String name;

    Player(String name) {
        this.name = name;
        count++;
    }

    static boolean isFull() {
        return count >= MAX;
    }
}`, R`
new Player("A");
new Player("B");
System.out.println(Player.count);
System.out.println(Player.isFull());`),
  q: [["There are 50 objects. How many copies of a static field exist?", "1", ["50", "0"], "It belongs to the class."],
    ["Why can't a static method use a normal field directly?", "It has no object to take it from", ["Fields are always private", "Static methods are slower"], "Without an object there is no this."]],
  k: { d: "Write a class [[Ticket]]. Every new ticket gets the next number, starting from 1. [[getNumber()]] returns it, and the static method [[getSold()]] returns how many exist.", s: C("// write the Ticket class here", R`Ticket a = new Ticket();
Ticket b = new Ticket();
Ticket c = new Ticket();
System.out.println(a.getNumber() + " " + c.getNumber());
System.out.println(Ticket.getSold());`),
    a: C(R`class Ticket {
    private static int sold = 0;
    private final int number;

    Ticket() {
        sold++;
        number = sold;
    }

    int getNumber() {
        return number;
    }

    static int getSold() {
        return sold;
    }
}`, R`Ticket a = new Ticket();
Ticket b = new Ticket();
Ticket c = new Ticket();
System.out.println(a.getNumber() + " " + c.getNumber());
System.out.println(Ticket.getSold());`), t: [["", "1 3\n3"]], h: "You need one static field (sold) and one normal field (number). The constructor updates both.", need: ["static\\s+int", "Use a static field."] } });

L({ id: "inheritance", title: "Inheritance", x: `
A boss is an enemy with extra powers. You do not want to write all the enemy code again. With [[extends]], the new class gets everything from the old one:

| class Enemy {
|     int health;
|
|     Enemy(int health) {
|         this.health = health;
|     }
|
|     void attack() {
|         System.out.println("Hit");
|     }
| }
|
| class Boss extends Enemy {
|     Boss() {
|         super(200);
|     }
|
|     @Override
|     void attack() {
|         super.attack();
|         System.out.println("Fire!");
|     }
| }

Enemy is the **parent** and Boss is the **child**. This is called **inheritance**.

- [[super(200)]] runs the parent's constructor. It must be the first line
- [[@Override]] means "I am replacing the parent's version". If you spell the name wrong, Java tells you
- [[super.attack()]] runs the parent's version from inside yours
- [[protected]] before a field means the children may use it too

**When should you use it?** Say it out loud. "A boss **is an** enemy" sounds right, so use extends. "A car is an engine" sounds wrong. A car **has an** engine, so the engine should be a field.`,
  e: C(R`class Enemy {
    protected String name;

    Enemy(String name) {
        this.name = name;
    }

    void attack() {
        System.out.println(name + " attacks");
    }
}

class Boss extends Enemy {
    Boss(String name) {
        super(name);
    }

    @Override
    void attack() {
        super.attack();
        System.out.println(name + " attacks again, with fire");
    }
}`, R`
new Enemy("Goblin").attack();
new Boss("Dragon").attack();`),
  q: [["What does super(name) do?", "Calls the parent's constructor", ["Creates a second object", "Renames the class"], "The parent part must be set up first."],
    ["Which one should use a field instead of extends?", "Car and Engine", ["Dog and Animal", "Boss and Enemy"], "A car is not an engine. It has one."]],
  k: { d: "[[Animal]] is ready. Write [[Dog]], which extends it. Its [[speak()]] prints the parent's line first and then [[Woof]].", s: C(R`class Animal {
    protected String name;

    Animal(String name) {
        this.name = name;
    }

    void speak() {
        System.out.println(name + " says:");
    }
}

// write the Dog class here`, IN + R`Dog d = new Dog(in.next());
d.speak();`, SCAN),
    a: C(R`class Animal {
    protected String name;

    Animal(String name) {
        this.name = name;
    }

    void speak() {
        System.out.println(name + " says:");
    }
}

class Dog extends Animal {
    Dog(String name) {
        super(name);
    }

    @Override
    void speak() {
        super.speak();
        System.out.println("Woof");
    }
}`, IN + R`Dog d = new Dog(in.next());
d.speak();`, SCAN), t: [["Rex", "Rex says:\nWoof"], ["Luna", "Luna says:\nWoof"]], h: "Dog needs its own constructor that calls super(name).", need: ["extends\\s+Animal", "Dog must extend Animal."] } });

L({ id: "polymorphism", title: "Polymorphism and abstract classes", x: `
Say you have circles and squares, and you want the area of each. Give them the same parent, [[Shape]]. Then a Shape variable can hold any of them:

| abstract class Shape {
|     abstract double area();
| }
|
| class Square extends Shape {
|     double side;
|
|     Square(double side) {
|         this.side = side;
|     }
|
|     double area() {
|         return side * side;
|     }
| }

| Shape s = new Square(3);
| System.out.println(s.area());   // 9.0

The variable says Shape, but the real object is a Square. Java always runs the version of the **real object**. This is called **polymorphism**, which means "many forms".

**Why is it useful?** One loop can go over all the shapes and call [[area()]] on each. If you add a triangle later, the loop does not change.

**What is [[abstract]]?** It means "not finished". You cannot write new Shape(), because a plain "shape" has no area. The line [[abstract double area();]] has no code. It is an order to the children: each of you must write this method.

To check what an object really is: [[if (s instanceof Square q)]]. If the answer is yes, you get it in [[q]] as a Square.`,
  e: C(R`abstract class Shape {
    abstract double area();

    void show() {
        System.out.println("Area " + area());
    }
}

class Square extends Shape {
    double side;
    Square(double side) { this.side = side; }
    @Override double area() { return side * side; }
}

class Triangle extends Shape {
    double base, height;
    Triangle(double base, double height) { this.base = base; this.height = height; }
    @Override double area() { return base * height / 2; }
}`, R`
Shape[] shapes = { new Square(3), new Triangle(4, 5) };
for (Shape s : shapes) {
    s.show();
    if (s instanceof Square q) System.out.println("Square of side " + q.side);
}`),
  q: [["Shape s = new Square(3); Which area() runs?", "Square's", ["Shape's", "Neither"], "The real object decides, not the variable's type."],
    ["What can you not do with an abstract class?", "Create it with new", ["Extend it", "Give it normal methods"], "It exists to be extended."]],
  k: { d: "Write an abstract class [[Employee]] with an abstract method [[int pay()]]. Then write [[Manager]], paid a fixed salary, and [[Worker]], paid hours * rate. Main adds up the pay.", s: C("// write Employee, Manager and Worker here", IN + R`Employee[] team = {
    new Manager(in.nextInt()),
    new Worker(in.nextInt(), in.nextInt())
};
int total = 0;
for (Employee e : team) total += e.pay();
System.out.println(total);`, SCAN),
    a: C(R`abstract class Employee {
    abstract int pay();
}

class Manager extends Employee {
    private final int salary;
    Manager(int salary) { this.salary = salary; }
    @Override int pay() { return salary; }
}

class Worker extends Employee {
    private final int hours, rate;
    Worker(int hours, int rate) { this.hours = hours; this.rate = rate; }
    @Override int pay() { return hours * rate; }
}`, IN + R`Employee[] team = {
    new Manager(in.nextInt()),
    new Worker(in.nextInt(), in.nextInt())
};
int total = 0;
for (Employee e : team) total += e.pay();
System.out.println(total);`, SCAN), t: [["5000 10 40", "5400"], ["100 0 99", "100"]], h: "An abstract method ends with a semicolon and has no body: abstract int pay();", need: ["abstract\\s+class", "Employee must be abstract."] } });

L({ id: "interfaces", title: "Interfaces", x: `
An **interface** is a list of things a class promises to do. It has the names of the methods, but no code.

| interface Flyer {
|     void fly();
| }
|
| class Duck implements Flyer {
|     public void fly() {
|         System.out.println("Flap flap");
|     }
| }

[[implements Flyer]] means: I promise that I have a [[fly()]] method. If you forget to write it, Java shows an error.

Now a plane and a duck can both be Flyers, even though they are very different things. A method that needs a Flyer accepts both.

Good to know:

- You must write [[public]] before these methods in your class
- A class can have only **one** parent, but it can make **many** promises: [[class Duck implements Flyer, Swimmer]]
- If you write [[default]] before a method in the interface, you can give it ready code

**Parent class or interface?** If the classes share code and fields, use a parent class. If they only share something they can **do**, use an interface.`,
  e: C(R`interface Damageable {
    void damage(int amount);

    default void destroy() {
        damage(9999);
    }
}

class Crate implements Damageable {
    @Override
    public void damage(int amount) {
        System.out.println("Crate breaks");
    }
}

class Wall implements Damageable {
    int strength = 500;

    @Override
    public void damage(int amount) {
        strength = Math.max(0, strength - amount);
        System.out.println("Wall at " + strength);
    }
}`, R`
Damageable[] targets = { new Crate(), new Wall() };
for (Damageable t : targets) t.damage(120);
targets[1].destroy();`),
  q: [["How many interfaces can a class implement?", "As many as it needs", ["One", "None if it extends a class"], "Only extends is limited to one."],
    ["What must a class do when it implements an interface?", "Write its abstract methods", ["Extend Object by hand", "Be abstract"], "default methods are optional to replace."]],
  k: { d: "Write an interface [[Discount]] with [[int apply(int price)]]. Then write [[HalfOff]], which returns half the price, and [[Minus10]], which takes off 10 but never goes below 0.", s: C("// write Discount, HalfOff and Minus10 here", IN + R`int price = in.nextInt();
Discount[] all = { new HalfOff(), new Minus10() };
for (Discount d : all) System.out.println(d.apply(price));`, SCAN),
    a: C(R`interface Discount {
    int apply(int price);
}

class HalfOff implements Discount {
    @Override
    public int apply(int price) {
        return price / 2;
    }
}

class Minus10 implements Discount {
    @Override
    public int apply(int price) {
        return Math.max(0, price - 10);
    }
}`, IN + R`int price = in.nextInt();
Discount[] all = { new HalfOff(), new Minus10() };
for (Discount d : all) System.out.println(d.apply(price));`, SCAN), t: [["80", "40\n70"], ["6", "3\n0"]], h: "Forgetting public on apply gives the error \"attempting to assign weaker access privileges\".", need: ["interface\\s+Discount", "Discount must be an interface."] } });

L({ id: "enums-records", title: "Enums and records", x: `
**Enum: a short list of options.** Use it when a value can only be one of a few things:

| enum Level { EASY, NORMAL, HARD }

| Level level = Level.HARD;
| System.out.println(level == Level.HARD);   // true
| System.out.println(level);                 // HARD

Why not use a String? Because if you type "Hrad" by mistake, Java says nothing and your program goes wrong. With an enum, a typo is an error you see right away.

You can compare enums with [[==]], use them in a switch, and go over all of them with [[Level.values()]]. An enum can also have fields and methods, like a class.

**Record: a class that only holds data.** You write one line and Java writes the rest:

| record Point(int x, int y) {}

| Point p = new Point(3, 4);
| System.out.println(p.x());   // 3
| System.out.println(p);       // Point[x=3, y=4]

You get the constructor, a way to read each value ([[p.x()]], with brackets), nice printing, and a correct [[equals]]. After you make a record, its values cannot change.`,
  e: C(R`enum Level {
    EASY(1), NORMAL(2), HARD(4);

    final int multiplier;

    Level(int multiplier) {
        this.multiplier = multiplier;
    }
}

record Point(int x, int y) {
    double distance() {
        return Math.sqrt(x * x + y * y);
    }
}`, R`
for (Level l : Level.values()) {
    System.out.println(l + " x" + l.multiplier);
}
Point p = new Point(3, 4);
System.out.println(p);
System.out.println(p.distance());
System.out.println(p.equals(new Point(3, 4)));`),
  q: [["Why is an enum better than a String for a difficulty level?", "Typos become compile errors", ["It uses the internet", "Strings cannot be compared"], "Only the listed values exist."],
    ["How do you read x from record Point(int x, int y)?", "p.x()", ["p.getX()", "p[0]"], "Record readers have the same name as the field, with no get."]],
  k: { d: "Write an enum [[Coin]] with BRONZE worth 1, SILVER worth 10 and GOLD worth 100. Write a record [[Stack(Coin coin, int amount)]] with a method [[total()]] that returns the worth.", s: C("// write Coin and Stack here", IN + R`Stack s = new Stack(Coin.valueOf(in.next()), in.nextInt());
System.out.println(s);
System.out.println(s.total());`, SCAN),
    a: C(R`enum Coin {
    BRONZE(1), SILVER(10), GOLD(100);

    final int worth;

    Coin(int worth) {
        this.worth = worth;
    }
}

record Stack(Coin coin, int amount) {
    int total() {
        return coin.worth * amount;
    }
}`, IN + R`Stack s = new Stack(Coin.valueOf(in.next()), in.nextInt());
System.out.println(s);
System.out.println(s.total());`, SCAN), t: [["GOLD 3", "Stack[coin=GOLD, amount=3]\n300"], ["SILVER 7", "Stack[coin=SILVER, amount=7]\n70"]], h: "Copy the Level enum from the example and change the names. The record gives you toString for free." } });

L({ id: "object-methods", title: "toString, equals and hashCode", x: `
Every object in Java already has three methods, even if you did not write them. But the ready versions are not very useful, so you often write your own.

**[[toString()]]: how the object looks as text.** Java uses it when you print an object or join it to text. Without your own version you get something strange, like [[Hero@1b6d3586]].

**[[equals(...)]]: are two objects the same?** Without your own version it works like [[==]]. It only says true if they are the very same object. Write your own to compare what is **inside**.

| record Card(String suit, int rank) {}

| Card a = new Card("Hearts", 7);
| Card b = new Card("Hearts", 7);
| System.out.println(a == b);        // false
| System.out.println(a.equals(b));   // true

**[[hashCode()]]: a number made from the object.** HashSet and HashMap use this number to find things fast. You will meet them soon.

One rule to remember: **if you write equals, write hashCode too**, with the same fields. If you do not, a HashSet can miss an object that is really there.

A record, like Card above, already does all three for you. In a normal class you write them yourself. The example below shows how.`,
  e: C(R`class Hero {
    private final String name;
    private final int level;

    Hero(String name, int level) {
        this.name = name;
        this.level = level;
    }

    @Override
    public String toString() {
        return name + " (level " + level + ")";
    }

    @Override
    public boolean equals(Object o) {
        return o instanceof Hero h && name.equals(h.name) && level == h.level;
    }

    @Override
    public int hashCode() {
        return Objects.hash(name, level);
    }
}`, R`
Hero a = new Hero("Ada", 5);
Hero b = new Hero("Ada", 5);
System.out.println(a);
System.out.println(a == b);
System.out.println(a.equals(b));`, "import java.util.Objects;"),
  q: [["When does Java call toString() by itself?", "When you print or join the object with text", ["When you create it", "Never"], "println(hero) calls hero.toString()."],
    ["You override equals. What else must you override?", "hashCode", ["toString", "main"], "Equal objects must have equal hash codes."]],
  k: { d: "Write a class [[Card]] with a String suit and an int rank. Printing it shows [[Hearts-7]]. Two cards with the same suit and rank are equal. Do not use a record this time.", s: C("// write the Card class here", R`Card a = new Card("Hearts", 7);
Card b = new Card("Hearts", 7);
Card c = new Card("Spades", 7);
System.out.println(a);
System.out.println(a.equals(b) + " " + a.equals(c));
System.out.println(new HashSet<>(Arrays.asList(a, b, c)).size());`, UTIL),
    a: C(R`class Card {
    private final String suit;
    private final int rank;

    Card(String suit, int rank) {
        this.suit = suit;
        this.rank = rank;
    }

    @Override
    public String toString() {
        return suit + "-" + rank;
    }

    @Override
    public boolean equals(Object o) {
        return o instanceof Card c && suit.equals(c.suit) && rank == c.rank;
    }

    @Override
    public int hashCode() {
        return Objects.hash(suit, rank);
    }
}`, R`Card a = new Card("Hearts", 7);
Card b = new Card("Hearts", 7);
Card c = new Card("Spades", 7);
System.out.println(a);
System.out.println(a.equals(b) + " " + a.equals(c));
System.out.println(new HashSet<>(Arrays.asList(a, b, c)).size());`, UTIL), t: [["", "Hearts-7\ntrue false\n2"]], h: "If the last line prints 3, your hashCode is missing.", need: ["hashCode", "Override hashCode as well."] } });

const BATTLE_MAIN = IN + R`Fighter a = new Warrior("Thor");
Fighter b = new Mage("Iris");
int rounds = in.nextInt();
for (int i = 0; i < rounds && a.isAlive() && b.isAlive(); i++) {
    a.attack(b);
    if (b.isAlive()) b.attack(a);
}
System.out.println(a);
System.out.println(b);`;
L({ id: "project-battle", title: "Project: battle simulator", project: true, x: `
You will build a battle between a warrior and a mage. You will use a parent class, private fields, and methods that replace the parent's.

**First think: who does what?** When a fighter gets hit, who lowers the health? The health is private, so only the fighter who was hit can change it, in [[takeDamage]]. The attacker only says how much damage to do.

[[takeDamage]] is the same for everyone, so write it once in the parent, [[Fighter]].

**Work in this order:**

- Fighter with its fields and methods
- [[toString]], so you can print a fighter
- Warrior
- Mage

Press Run after each step.`,
  e: C(R`class Robot {
    private int power = 10;

    void drain(int amount) {
        power = Math.max(0, power - amount);
    }

    void zap(Robot other) {
        other.drain(4);
    }

    @Override
    public String toString() {
        return "Robot " + power;
    }
}`, R`
Robot a = new Robot();
Robot b = new Robot();
a.zap(b);
a.zap(b);
System.out.println(a + ", " + b);`),
  q: [["Why should takeDamage be in Fighter and not in Warrior and Mage?", "It is the same for both, so write it once", ["Abstract classes need it", "Warriors cannot take damage"], "Shared behavior belongs in the parent."]],
  k: { d: "Write an abstract class [[Fighter]] with a name, private health, [[isAlive()]], [[takeDamage(int)]] (health never goes below 0) and an abstract [[attack(Fighter other)]]. [[Warrior]] starts with 100 health and always deals 15. [[Mage]] starts with 60 health and deals 10 on the first attack, 20 on the second, 30 on the third, and so on. Printing a fighter shows [[Thor: 80]].", s: C("// write Fighter, Warrior and Mage here", BATTLE_MAIN, SCAN),
    a: C(R`abstract class Fighter {
    private final String name;
    private int health;

    Fighter(String name, int health) {
        this.name = name;
        this.health = health;
    }

    boolean isAlive() {
        return health > 0;
    }

    void takeDamage(int amount) {
        health = Math.max(0, health - amount);
    }

    abstract void attack(Fighter other);

    @Override
    public String toString() {
        return name + ": " + health;
    }
}

class Warrior extends Fighter {
    Warrior(String name) {
        super(name, 100);
    }

    @Override
    void attack(Fighter other) {
        other.takeDamage(15);
    }
}

class Mage extends Fighter {
    private int damage = 0;

    Mage(String name) {
        super(name, 60);
    }

    @Override
    void attack(Fighter other) {
        damage += 10;
        other.takeDamage(damage);
    }
}`, BATTLE_MAIN, SCAN), t: [["1", "Thor: 90\nIris: 45"], ["2", "Thor: 70\nIris: 30"], ["10", "Thor: 40\nIris: 0"]], h: "Mage needs an extra field that remembers its damage and grows by 10 on each attack.", need: ["abstract\\s+class", "Fighter must be abstract."] } });

unit("Collections and errors", "The everyday toolkit of real Java programs.");

L({ id: "arraylist", title: "ArrayList", x: `
An array can never get bigger. An **ArrayList** can. It is a list that grows when you add things.

| List<String> names = new ArrayList<>();
| names.add("Noa");
| names.add("Dan");
| System.out.println(names.get(0));    // Noa
| System.out.println(names.size());    // 2
| names.remove(0);
| System.out.println(names);           // [Dan]

- [[add(x)]] puts x at the end
- [[get(0)]] gives the item at position 0
- [[set(0, x)]] replaces the item at position 0
- [[remove(0)]] takes out the item at position 0
- [[size()]] tells you how many there are
- [[contains(x)]] tells you if x is in the list
- [[isEmpty()]] tells you if there is nothing in it

**What is in the [[< >]]?** The type of the things in the list. For whole numbers you must write [[Integer]], not int: [[List<Integer>]]. Apart from that, you use the numbers as usual.

**Watch out:** do not remove items while a for-each loop is going over the list. It usually crashes. Use this line, which means "remove every x that is below 0": [[list.removeIf(x -> x < 0);]]`,
  e: UTIL + "\n\n" + M(R`
List<String> bag = new ArrayList<>();
bag.add("sword");
bag.add("apple");
bag.add("map");
bag.remove("apple");
bag.add(0, "shield");
System.out.println(bag + " size " + bag.size());

List<Integer> nums = new ArrayList<>(List.of(5, -2, 8, -1));
nums.removeIf(n -> n < 0);
Collections.sort(nums);
System.out.println(nums);`),
  q: [["How do you make a list of whole numbers?", "List<Integer>", ["List<int>", "int<List>"], "Generics need object types, and Integer is the object version of int."],
    ["Which gives the number of items in a list?", "size()", ["length", "count"], "Arrays have length, collections have size()."]],
  k: { d: "Read words until you meet [[end]]. Keep each word only the first time it appears. Print the list, then its size.", s: UTIL + "\n\n" + M(IN + "List<String> words = new ArrayList<>();\n// your code here"),
    a: UTIL + "\n\n" + M(IN + R`List<String> words = new ArrayList<>();
String w = in.next();
while (!w.equals("end")) {
    if (!words.contains(w)) words.add(w);
    w = in.next();
}
System.out.println(words);
System.out.println(words.size());`), t: [["red blue red green blue end", "[red, blue, green]\n3"], ["end", "[]\n0"]], h: "Use contains before add. Compare with equals, not ==." } });

L({ id: "hashmap", title: "HashMap", x: `
A **map** stores pairs, like a phone book: you look up a name and get a number. The name is the **key** and the number is the **value**.

| Map<String, Integer> stock = new HashMap<>();
| stock.put("apple", 3);
| stock.put("apple", 5);
| System.out.println(stock.get("apple"));              // 5
| System.out.println(stock.get("pear"));               // null
| System.out.println(stock.getOrDefault("pear", 0));   // 0

In [[<String, Integer>]] the first type is the key and the second is the value.

- [[put(key, value)]] saves a pair. If the key is already there, the new value **replaces** the old one
- [[get(key)]] gives you the value, or [[null]] if the key is not there
- [[getOrDefault(key, 0)]] gives 0 and not null when the key is missing
- [[containsKey(key)]] asks if the key is there
- [[remove(key)]] deletes the pair

**Counting things** is very common, and there is a short way: [[map.merge(word, 1, Integer::sum);]] It means "add 1 to this word, or start it at 1".

A map finds a key very fast, even with a million pairs. But a HashMap does not keep any order. If you want the keys sorted, use [[TreeMap]]. If you want them in the order you added them, use [[LinkedHashMap]].`,
  e: UTIL + "\n\n" + M(R`
Map<String, Integer> stock = new TreeMap<>();
stock.put("potion", 5);
stock.put("arrow", 40);
stock.put("potion", 6);

System.out.println(stock.get("potion"));
System.out.println(stock.get("bomb"));
System.out.println(stock.getOrDefault("bomb", 0));

for (Map.Entry<String, Integer> e : stock.entrySet()) {
    System.out.println(e.getKey() + " = " + e.getValue());
}`),
  q: [["What does get return for a missing key?", "null", ["0", "An exception"], "Use getOrDefault when you want a safe value."],
    ["You put the same key twice. What happens?", "The new value replaces the old one", ["Both are kept", "An error"], "Each key exists once."]],
  k: { d: "Read a line and count how many times each word appears. Print each word and count like [[cat 2]], in alphabetical order.", s: UTIL + "\n\n" + M(IN + "String[] words = in.nextLine().split(\" \");\n// your code here"),
    a: UTIL + "\n\n" + M(IN + R`String[] words = in.nextLine().split(" ");
Map<String, Integer> counts = new TreeMap<>();
for (String w : words) {
    counts.merge(w, 1, Integer::sum);
}
for (String w : counts.keySet()) {
    System.out.println(w + " " + counts.get(w));
}`), t: [["dog cat dog bird cat dog", "bird 1\ncat 2\ndog 3"], ["hi", "hi 1"]], h: "A TreeMap keeps its keys sorted. counts.put(w, counts.getOrDefault(w, 0) + 1) also works.", need: ["Map", "Use a map."] } });

L({ id: "sets-queues", title: "Sets, queues and stacks", x: `
Lists are not the only choice. Pick the one that fits the job.

**Set: every item only once.** If you add the same thing again, nothing happens. A [[HashSet]] is very fast at answering "is it in there?". A [[TreeSet]] also keeps things sorted.

| Set<String> seen = new HashSet<>();
| System.out.println(seen.add("cat"));   // true
| System.out.println(seen.add("cat"));   // false
| System.out.println(seen.size());       // 1

**Queue: like a line at a shop.** The first one in is the first one out. [[offer(x)]] joins the end of the line and [[poll()]] takes the one in front.

**Stack: like a pile of plates.** You take the one you put down last. [[push(x)]] puts one on top and [[pop()]] takes the top one. An undo button works like this.

| Deque<String> plates = new ArrayDeque<>();
| plates.push("blue");
| plates.push("red");
| System.out.println(plates.pop());   // red

An [[ArrayDeque]] can be a queue or a stack. [[peek()]] shows you the next item without taking it.

There is also [[PriorityQueue]]. It always gives you the **smallest** item first.`,
  e: UTIL + "\n\n" + M(R`
Set<String> seen = new HashSet<>();
System.out.println(seen.add("a") + " " + seen.add("a"));

Queue<String> line = new ArrayDeque<>();
line.offer("first");
line.offer("second");
System.out.println(line.poll());

Deque<String> undo = new ArrayDeque<>();
undo.push("draw");
undo.push("erase");
System.out.println(undo.pop());

PriorityQueue<Integer> pq = new PriorityQueue<>(List.of(5, 1, 3));
System.out.println(pq.poll() + " then " + pq.peek());`),
  q: [["Which one fits an undo button?", "Stack", ["Queue", "Set"], "You undo the last action first."],
    ["You need to check quickly whether an item was seen before. What do you use?", "HashSet", ["ArrayList", "Queue"], "A list checks every item one by one."]],
  k: { d: "Read a word made of brackets [[( ) { }]] and print [[true]] if every bracket closes correctly, otherwise [[false]]. This is how a compiler checks your code. [[({})]] is correct and [[({)}]] is not.", s: UTIL + "\n\n" + M(IN + "String s = in.next();\nDeque<Character> open = new ArrayDeque<>();\n// your code here"),
    a: UTIL + "\n\n" + M(IN + R`String s = in.next();
Deque<Character> open = new ArrayDeque<>();
boolean ok = true;
for (char c : s.toCharArray()) {
    if (c == '(' || c == '{') {
        open.push(c);
    } else {
        char need = c == ')' ? '(' : '{';
        if (open.isEmpty() || open.pop() != need) {
            ok = false;
            break;
        }
    }
}
System.out.println(ok && open.isEmpty());`), t: [["({})", "true"], ["({)}", "false"], ["((", "false"], ["())", "false"], ["(){}", "true"]], h: "Push every opening bracket. For a closing one, pop and check that it matches. At the end the stack must be empty." } });

L({ id: "generics", title: "Generics", x: `
In [[List<String>]], the part in [[< >]] says what is in the list. You can make your own classes that work like that. This is called **generics**.

| class Box<T> {
|     private T item;
|
|     Box(T item) {
|         this.item = item;
|     }
|
|     T get() {
|         return item;
|     }
| }

[[T]] is an empty space for a type. You fill it when you use the box:

| Box<String> word = new Box<>("hi");
| Box<Integer> number = new Box<>(5);
| System.out.println(word.get());         // hi
| System.out.println(number.get() + 1);   // 6

One class works for every type. And if you try to put a number in a [[Box<String>]], Java shows an error **before** the program runs.

A method can have its own T too. Write it before the return type: [[static <T> void show(T item)]].

**Asking for more.** Sometimes T must be able to do something. [[<T extends Comparable<T>>]] means "only types that can be compared", like numbers and text. Then you may write [[a.compareTo(b)]]. The answer is below 0 if a is smaller, 0 if they are equal, and above 0 if a is bigger.`,
  e: C(R`class Box<T> {
    private T item;

    void put(T item) { this.item = item; }
    T take() { return item; }
}

class Tools {
    static <T extends Comparable<T>> T bigger(T a, T b) {
        return a.compareTo(b) > 0 ? a : b;
    }
}`, R`
Box<String> box = new Box<>();
box.put("ring");
String s = box.take();
System.out.println(s.toUpperCase());

System.out.println(Tools.bigger(3, 8));
System.out.println(Tools.bigger("pear", "apple"));`),
  q: [["What is the main benefit of generics?", "Type mistakes are caught at compile time", ["Programs use no memory", "Lists become sorted"], "You also avoid casts."],
    ["What does <T extends Comparable<T>> mean?", "T must be a type that can be compared", ["T is a subclass of Main", "T is a number"], "That is what lets you call compareTo."]],
  k: { d: "Write a generic class [[Pair<A, B>]] with a constructor, [[first()]], [[second()]], and [[swap()]], which returns a new [[Pair<B, A>]].", s: C("// write the Pair class here", R`Pair<String, Integer> p = new Pair<>("age", 14);
String name = p.first();
int value = p.second();
Pair<Integer, String> q = p.swap();
System.out.println(name + " " + value);
System.out.println(q.first() + " " + q.second());`),
    a: C(R`class Pair<A, B> {
    private final A first;
    private final B second;

    Pair(A first, B second) {
        this.first = first;
        this.second = second;
    }

    A first() { return first; }
    B second() { return second; }

    Pair<B, A> swap() {
        return new Pair<>(second, first);
    }
}`, R`Pair<String, Integer> p = new Pair<>("age", 14);
String name = p.first();
int value = p.second();
Pair<Integer, String> q = p.swap();
System.out.println(name + " " + value);
System.out.println(q.first() + " " + q.second());`), t: [["", "age 14\n14 age"]], h: "The fields have types A and B. swap returns new Pair<>(second, first)." } });

L({ id: "exceptions", title: "Exceptions", x: `
When something goes wrong while the program runs, Java makes an **exception**. If you do nothing about it, the program stops and prints an error. That printed text is called a **stack trace**. Read the first lines: they say what went wrong and on which line.

You can **catch** the problem so the program keeps going:

| try {
|     int n = Integer.parseInt("abc");
|     System.out.println(n);
| } catch (NumberFormatException e) {
|     System.out.println("Not a number");   // Not a number
| } finally {
|     System.out.println("Done");           // Done
| }

- [[try]]: code that might fail
- [[catch]]: what to do if that problem happens. In the brackets you write which problem
- [[finally]]: runs at the end, with an error or without one. You can leave it out

Do not leave a catch empty. Then the problem is hidden and you will not know why things are wrong.

You can also make an exception yourself, when someone gives your method a bad value: [[throw new IllegalArgumentException("Age cannot be negative");]]`,
  e: R`public class Main {
    static int parseAge(String text) {
        int age = Integer.parseInt(text);
        if (age < 0) throw new IllegalArgumentException("Age cannot be negative");
        return age;
    }

    public static void main(String[] args) {
        String[] inputs = {"14", "cat", "-3"};
        for (String s : inputs) {
            try {
                System.out.println("Age: " + parseAge(s));
            } catch (NumberFormatException e) {
                System.out.println("Not a number: " + s);
            } catch (IllegalArgumentException e) {
                System.out.println("Problem: " + e.getMessage());
            } finally {
                System.out.println("checked");
            }
        }
    }
}`,
  q: [["When does finally run?", "Always, error or not", ["Only after an error", "Only without an error"], "It is meant for cleanup."],
    ["What happens to an exception nobody catches?", "The program stops with a stack trace", ["Java ignores it", "It becomes null"], "The trace tells you the file and the line."]],
  k: { d: "Read two words. If both are whole numbers, print the first divided by the second. If one is not a number print [[Bad number]], and if you divide by zero print [[Cannot divide by zero]]. Dividing an int by 0 throws [[ArithmeticException]].", s: MS("String a = in.next();\nString b = in.next();\n// your code here"),
    a: MS(R`String a = in.next();
String b = in.next();
try {
    System.out.println(Integer.parseInt(a) / Integer.parseInt(b));
} catch (NumberFormatException e) {
    System.out.println("Bad number");
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero");
}`), t: [["20 4", "5"], ["x 4", "Bad number"], ["8 0", "Cannot divide by zero"]], h: "One try with two catch blocks. Integer.parseInt throws NumberFormatException.", need: ["catch", "Use try and catch."] } });

L({ id: "files", title: "Files and checked exceptions", x: `
Your program can save text to a file and read it back:

| Path path = Path.of("note.txt");
| Files.writeString(path, "hello");
| System.out.println(Files.readString(path));   // hello

[[Files.readAllLines(path)]] gives you a list with one item for each line.

**Two kinds of exceptions.** Files bring a new rule, because a file can be missing.

- Some problems are mistakes in your code, like using null. Java does not force you to do anything about them. They are called **unchecked**
- Some problems come from outside, like a missing file ([[IOException]]). Java **forces** you to think about them. They are called **checked**

For a checked one you have two choices: catch it, or write [[throws IOException]] after the brackets of your method. That means "whoever calls me must deal with it".

You can make your own type of exception. If it extends [[Exception]] it is checked. If it extends [[RuntimeException]] it is unchecked.

**Closing files.** If you open a file to write many lines, it must be closed at the end. Java does it for you if you open it in the brackets of a try. This is called **try-with-resources**: [[try (var out = Files.newBufferedWriter(path)) { ... }]]

On this site the files go to a temporary folder that is deleted after each run.`,
  e: R`import java.io.*;
import java.nio.file.*;
import java.util.List;

public class Main {
    public static void main(String[] args) throws IOException {
        Path path = Path.of("scores.txt");
        try (BufferedWriter out = Files.newBufferedWriter(path)) {
            out.write("Noa 90\n");
            out.write("Adam 75\n");
        }

        List<String> lines = Files.readAllLines(path);
        for (String line : lines) System.out.println("> " + line);

        try {
            Files.readString(Path.of("missing.txt"));
        } catch (NoSuchFileException e) {
            System.out.println("No file called " + e.getMessage());
        }
    }
}`,
  q: [["What does the compiler demand for a checked exception?", "Catch it or declare it with throws", ["Nothing", "Restart the program"], "This forces you to think about outside failures."],
    ["What does try-with-resources do?", "Closes the resource automatically", ["Tries the code twice", "Makes files smaller"], "It closes even if an exception is thrown."]],
  k: { d: "Write a checked exception [[LowFundsException]] that takes a message, and a method [[pay(int money, int price)]] that throws it with the message [[Missing N]], where N is the missing amount, or returns the change.", s: C("// write LowFundsException here", "", SCAN).replace(/public class Main[\s\S]*/, "") + R`public class Main {
    // write the pay method here

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        try {
            System.out.println("Change: " + pay(in.nextInt(), in.nextInt()));
        } catch (LowFundsException e) {
            System.out.println(e.getMessage());
        }
    }
}`, a: R`import java.util.Scanner;

class LowFundsException extends Exception {
    LowFundsException(String message) {
        super(message);
    }
}

public class Main {
    static int pay(int money, int price) throws LowFundsException {
        if (money < price) {
            throw new LowFundsException("Missing " + (price - money));
        }
        return money - price;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        try {
            System.out.println("Change: " + pay(in.nextInt(), in.nextInt()));
        } catch (LowFundsException e) {
            System.out.println(e.getMessage());
        }
    }
}`, t: [["50 30", "Change: 20"], ["10 25", "Missing 15"], ["5 5", "Change: 0"]], h: "class LowFundsException extends Exception, with a constructor that calls super(message). The method needs throws LowFundsException." } });

unit("Modern Java", "Lambdas, streams, and professional habits.");

L({ id: "lambdas", title: "Lambdas", x: `
A **lambda** is a tiny method with no name. You can put it in a variable or send it to another method.

[[n -> n * 2]]

Read the arrow as "becomes": n becomes n * 2. The left side is what comes in, and the right side is the answer. With two inputs, add brackets: [[(a, b) -> a + b]].

Java has ready types for lambdas. You choose by what goes in and what comes out:

- [[Function<A, B>]]: gets an A and gives a B. Run it with [[apply]]
- [[Predicate<T>]]: gets a T and answers true or false. Run it with [[test]]
- [[Consumer<T>]]: gets a T and gives nothing back, like printing. Run it with [[accept]]
- [[Supplier<T>]]: gets nothing and gives a T. Run it with [[get]]

| Function<Integer, Integer> twice = n -> n * 2;
| Predicate<Integer> isBig = n -> n > 100;
| System.out.println(twice.apply(5));   // 10
| System.out.println(isBig.test(5));    // false

All of these are interfaces with exactly **one** method to write. A lambda works for any interface like that, also one you made.

If your lambda only calls one method, there is a shorter way. [[x -> System.out.println(x)]] can be written as [[System.out::println]].

A lambda can use a variable from outside, but only if that variable never changes.`,
  e: R`import java.util.*;
import java.util.function.*;

` + M(R`
Function<Integer, Integer> twice = n -> n * 2;
Predicate<String> isLong = s -> s.length() > 4;
Supplier<String> hello = () -> "hello";

System.out.println(twice.apply(21));
System.out.println(isLong.test("Java"));
System.out.println(hello.get());

List<String> names = List.of("Noa", "Adam", "Lior");
names.forEach(System.out::println);

Function<Integer, Integer> plusOne = n -> n + 1;
System.out.println(twice.andThen(plusOne).apply(10));`),
  q: [["What can a lambda be used for?", "An interface with one abstract method", ["Any class", "Only lists"], "Java then knows exactly which method the lambda fills in."],
    ["Which interface returns true or false?", "Predicate", ["Consumer", "Supplier"], "You call it with test."]],
  k: { d: "Write a method [[change(List<Integer> list, Function<Integer, Integer> f)]] that returns a new list with f applied to every item.", s: R`import java.util.*;
import java.util.function.*;

public class Main {
    // write the change method here

    public static void main(String[] args) {
        List<Integer> nums = List.of(1, 2, 3);
        System.out.println(change(nums, n -> n * 10));
        System.out.println(change(nums, n -> n * n + 1));
        System.out.println(nums);
    }
}`, a: R`import java.util.*;
import java.util.function.*;

public class Main {
    static List<Integer> change(List<Integer> list, Function<Integer, Integer> f) {
        List<Integer> result = new ArrayList<>();
        for (int n : list) result.add(f.apply(n));
        return result;
    }

    public static void main(String[] args) {
        List<Integer> nums = List.of(1, 2, 3);
        System.out.println(change(nums, n -> n * 10));
        System.out.println(change(nums, n -> n * n + 1));
        System.out.println(nums);
    }
}`, t: [["", "[10, 20, 30]\n[2, 5, 10]\n[1, 2, 3]"]], h: "Create a new ArrayList, loop over the old one, and add f.apply(n) each time." } });

L({ id: "sorting", title: "Sorting your own objects", x: `
Java knows how to sort numbers and words. But how should it sort players? By name? By score? You have to tell it. The thing that tells it is a **Comparator**.

| record Player(String name, int score) {}

| List<Player> list = new ArrayList<>();
| list.add(new Player("Noa", 50));
| list.add(new Player("Dan", 80));
| list.sort(Comparator.comparingInt(Player::score).reversed());
| System.out.println(list.get(0).name());   // Dan

Read it as: compare them by score, and turn the order around so the biggest is first. [[Player::score]] is a short way to say "the score of the player".

- [[Comparator.comparing(Player::name)]] sorts by text
- [[Comparator.comparingInt(Player::score)]] sorts by a whole number
- [[.reversed()]] turns the order around
- [[.thenComparing(Player::name)]] decides what to do when two are **equal**

**One normal order for a class.** If your class has one obvious order, it can implement [[Comparable]] and have a method called [[compareTo]]. The method answers with a number:

- Below 0: this object comes first
- 0: they are equal
- Above 0: this object comes after

To compare two ints there, use [[Integer.compare(a, b)]]. Do not use [[a - b]], because it goes wrong with very big numbers.`,
  e: C(R`record Player(String name, int score) {}`, R`
List<Player> players = new ArrayList<>(List.of(
    new Player("Noa", 50), new Player("Lior", 80), new Player("Adam", 50)));

players.sort(Comparator.comparing(Player::name));
System.out.println(players);

players.sort(Comparator.comparingInt(Player::score).reversed()
        .thenComparing(Player::name));
for (Player p : players) System.out.println(p.name() + " " + p.score());`, UTIL),
  q: [["What does thenComparing do?", "Breaks ties", ["Sorts twice as fast", "Reverses the order"], "It is used only when the first rule says two items are equal."],
    ["compareTo returns a negative number. What does it mean?", "This object comes first", ["This object comes last", "An error"], "Think of it as this minus other."]],
  k: { d: "Read n, then n lines of a product name and a price. Print the names from cheapest to most expensive. If prices are equal, sort by name.", s: C("record Product(String name, int price) {}", IN + "int n = in.nextInt();\nList<Product> list = new ArrayList<>();\n// your code here", UTIL),
    a: C("record Product(String name, int price) {}", IN + R`int n = in.nextInt();
List<Product> list = new ArrayList<>();
for (int i = 0; i < n; i++) {
    list.add(new Product(in.next(), in.nextInt()));
}
list.sort(Comparator.comparingInt(Product::price).thenComparing(Product::name));
for (Product p : list) System.out.println(p.name());`, UTIL), t: [["3\nmouse 80\ncable 20\npad 50", "cable\npad\nmouse"], ["3\nb 5\na 5\nc 1", "c\na\nb"]], h: "comparingInt(Product::price).thenComparing(Product::name)" } });

L({ id: "streams", title: "Streams", x: `
Think of a factory line. Items move along it, and each station does one thing to them. A **stream** is like that for a list.

| List<Integer> nums = List.of(1, 5, 8);
| List<Integer> result = nums.stream()
|     .filter(n -> n > 2)
|     .map(n -> n * 10)
|     .toList();
| System.out.println(result);   // [50, 80]

Step by step: [[stream()]] starts the line. [[filter]] keeps only the numbers above 2. [[map]] turns each one into something else, here 10 times bigger. [[toList()]] collects them into a new list. The old list does not change.

**Stations in the middle:**

- [[filter(...)]] keeps the items that fit
- [[map(...)]] changes every item
- [[sorted()]] puts them in order, [[distinct()]] removes doubles, [[limit(3)]] takes only the first 3

**The end of the line.** You need one of these, or nothing happens at all:

- [[toList()]] makes a list
- [[count()]] counts the items
- [[forEach(...)]] does something with each one
- [[anyMatch(...)]] asks if at least one fits, and [[allMatch(...)]] asks if all of them fit

To add numbers up, first turn them into plain ints: [[nums.stream().mapToInt(n -> n).sum()]].

[[IntStream.rangeClosed(1, 5)]] starts a line with the numbers 1 to 5.`,
  e: R`import java.util.*;
import java.util.stream.*;

` + M(R`
List<String> names = List.of("Noa", "Adam", "Lior", "Alma", "Adam");

List<String> result = names.stream()
        .filter(n -> n.startsWith("A"))
        .distinct()
        .map(String::toUpperCase)
        .sorted()
        .toList();
System.out.println(result);

int letters = names.stream().mapToInt(String::length).sum();
System.out.println(letters);
System.out.println(IntStream.rangeClosed(1, 5).sum());`),
  q: [["What does map do in a stream?", "Transforms each item", ["Creates a HashMap", "Removes items"], "Removing items is the job of filter."],
    ["When does a stream actually run?", "When an ending such as toList is called", ["At stream()", "At the first filter"], "The middle steps are lazy."]],
  k: { d: "Read a line of numbers. Using a stream, keep only the even ones, square them, and print their sum.", s: UTIL + "\n\n" + M(IN + "String[] parts = in.nextLine().split(\" \");\n// your code here"),
    a: UTIL + "\n\n" + M(IN + R`String[] parts = in.nextLine().split(" ");
int sum = Arrays.stream(parts)
        .mapToInt(Integer::parseInt)
        .filter(n -> n % 2 == 0)
        .map(n -> n * n)
        .sum();
System.out.println(sum);`), t: [["1 2 3 4", "20"], ["5 7", "0"], ["10 -2", "104"]], h: "Arrays.stream(parts).mapToInt(Integer::parseInt) gives you a stream of ints.", need: ["stream", "Use a stream."] } });

L({ id: "collectors", title: "Grouping and Optional", x: `
At the end of a stream you can build bigger things than a list. You do it with [[collect(...)]] and a helper called [[Collectors]].

**Join texts together:**

| List<String> pets = List.of("cat", "dog");
| System.out.println(pets.stream().collect(Collectors.joining(", ")));   // cat, dog

**Put things in groups.** [[Collectors.groupingBy(Item::type)]] makes a map. Each type is a key, and its value is the list of items of that type.

**Count each group:**

| List<String> pets = List.of("cat", "dog", "cat");
| Map<String, Long> counts = pets.stream().collect(
|     Collectors.groupingBy(p -> p, TreeMap::new, Collectors.counting()));
| System.out.println(counts);   // {cat=2, dog=1}

It has three parts: how to group, what kind of map (a TreeMap is sorted), and what to do with each group (count it).

**When there may be no answer.** What is the biggest number in an empty list? There is none. So [[max()]] gives you an **Optional**. It is a box that may have something in it, or may be empty:

- [[orElse(0)]] gives what is in the box, or 0 if it is empty
- [[ifPresent(x -> ...)]] does something only if there is a value
- [[isPresent()]] asks if there is a value

This way you cannot forget the empty case.`,
  e: C(R`record Item(String name, String type, int price) {}`, R`
List<Item> items = List.of(
    new Item("sword", "weapon", 90),
    new Item("bow", "weapon", 70),
    new Item("bread", "food", 5));

Map<String, List<Item>> byType = items.stream()
        .collect(Collectors.groupingBy(Item::type));
System.out.println(byType.get("weapon").size());

System.out.println(items.stream().map(Item::name).collect(Collectors.joining(", ")));

Optional<Item> best = items.stream().max(Comparator.comparingInt(Item::price));
best.ifPresent(i -> System.out.println("Best: " + i.name()));

String magic = items.stream().filter(i -> i.type().equals("magic"))
        .map(Item::name).findFirst().orElse("none");
System.out.println(magic);`, UTIL + "\nimport java.util.stream.*;"),
  q: [["Why does max() return an Optional?", "The stream may be empty", ["To run faster", "Because max is random"], "An empty stream has no maximum."],
    ["What does groupingBy produce?", "A Map", ["A List", "A String"], "Each key leads to the items in that group."]],
  k: { d: "Read a line of words. Count how many words there are of each length, and print lines like [[3: 2]] (length: count), shortest first.", s: UTIL + "\nimport java.util.stream.*;\n\n" + M(IN + "String[] words = in.nextLine().split(\" \");\n// your code here"),
    a: UTIL + "\nimport java.util.stream.*;\n\n" + M(IN + R`String[] words = in.nextLine().split(" ");
Map<Integer, Long> counts = Arrays.stream(words)
        .collect(Collectors.groupingBy(String::length, TreeMap::new, Collectors.counting()));
counts.forEach((len, n) -> System.out.println(len + ": " + n));`), t: [["the cat likes fish", "3: 2\n4: 1\n5: 1"], ["a b c", "1: 3"]], h: "groupingBy(String::length, TreeMap::new, Collectors.counting()) gives a Map<Integer, Long>.", need: ["groupingBy", "Use groupingBy."] } });

L({ id: "modern", title: "Sealed types and modern syntax", x: `
Newer versions of Java have some shorter ways to write things.

**[[var]]: let Java find the type.**

| var name = "Noa";
| System.out.println(name.length());   // 3

Java sees the text and knows it is a String. The type is still fixed, and you cannot put a number in [[name]] later.

**Text on several lines.** Put it between three quotes: [["""]]. Then you do not need many print lines.

**Check and use together.** [[if (s instanceof Circle c)]] asks "is s a Circle?". If it is, you can use it right away as [[c]].

**[[sealed]]: a closed list of children.** Normally any class can implement your interface. With sealed, you decide who may:

| sealed interface Shape permits Circle, Square {}
|
| record Circle(double r) implements Shape {}
|
| record Square(double side) implements Shape {}

Now a Shape is a Circle or a Square, and nothing else. It is a clear way to say "these are all the options".

This course uses Java 17. From Java 21 you can also use types in a switch: [[case Circle c -> ...]].`,
  e: C(R`sealed interface Result permits Success, Failure {}
record Success(int value) implements Result {}
record Failure(String reason) implements Result {}`, R`
var results = List.of(new Success(42), new Failure("no internet"));
for (Result r : results) {
    if (r instanceof Success s) System.out.println("Got " + s.value());
    else if (r instanceof Failure f) System.out.println("Failed: " + f.reason());
}

String menu = """
        1. Play
        2. Quit
        """;
System.out.print(menu);`, "import java.util.List;"),
  q: [["What does sealed do?", "Limits which types may implement or extend it", ["Makes fields private", "Prevents all inheritance"], "final is the one that prevents all of it."],
    ["Does var make a variable able to change type?", "No, the type is fixed when it is created", ["Yes", "Only for numbers"], "var x = 5; is exactly an int."]],
  k: { d: "Write a sealed interface [[Command]] with records [[Move(int steps)]] and [[Say(String text)]]. In [[run(Command c)]], return [[Moved 3]] or [[Hello!]] (the text plus an exclamation mark), using instanceof patterns.", s: C("// write Command, Move and Say here", "") .replace(/public class Main[\s\S]*/, "") + R`public class Main {
    static String run(Command c) {
        // your code here
        return "";
    }

    public static void main(String[] args) {
        System.out.println(run(new Move(3)));
        System.out.println(run(new Say("Hello")));
    }
}`, a: R`sealed interface Command permits Move, Say {}
record Move(int steps) implements Command {}
record Say(String text) implements Command {}

public class Main {
    static String run(Command c) {
        if (c instanceof Move m) return "Moved " + m.steps();
        if (c instanceof Say s) return s.text() + "!";
        return "";
    }

    public static void main(String[] args) {
        System.out.println(run(new Move(3)));
        System.out.println(run(new Say("Hello")));
    }
}`, t: [["", "Moved 3\nHello!"]], h: "record Move(int steps) implements Command {}", need: ["sealed", "Make the interface sealed."] } });

L({ id: "bigo", title: "Speed and Big-O", x: `
Is your code fast? With 10 items, everything is fast. The question is what happens with a million. **Big-O** is a short way to say how the work grows when there are more items. The letter **n** is the number of items.

- **O(1)**: always the same work. Example: [[array[5]]], or finding a key in a HashMap
- **O(log n)**: cuts the problem in half each time. A million items take only about 20 steps
- **O(n)**: looks at every item once. Example: finding the biggest number
- **O(n log n)**: good sorting, like [[Arrays.sort]]
- **O(n²)**: a loop inside a loop over the same items. A million items means a million times a million steps. That is far too slow

**How to fix a slow O(n²).** Often the inner loop is searching for something you already saw. Put what you saw in a [[HashSet]], and then you can check it in one step.

**Binary search** is how you find a page in a book. Open it in the middle. Is your page before or after? Throw away the wrong half and do it again. That is O(log n), but it only works if the items are **sorted**.`,
  e: R`public class Main {
    static int steps = 0;

    static int find(int[] sorted, int target) {
        int low = 0, high = sorted.length - 1;
        while (low <= high) {
            steps++;
            int mid = low + (high - low) / 2;
            if (sorted[mid] == target) return mid;
            if (sorted[mid] < target) low = mid + 1;
            else high = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int[] data = new int[1_000_000];
        for (int i = 0; i < data.length; i++) data[i] = i * 2;
        System.out.println("Position " + find(data, 1_234_568));
        System.out.println("Steps: " + steps);
    }
}`,
  q: [["Two nested loops both go over n items. What is the cost?", "O(n²)", ["O(n)", "O(log n)"], "n rounds of n steps each."],
    ["What does binary search require?", "Sorted data", ["A HashMap", "Even numbers"], "Otherwise you cannot know which half to throw away."]],
  k: { d: "Read a target, a count n, and n numbers. Print [[true]] if two different positions add up to the target, otherwise [[false]]. Do it in one pass with a HashSet, without nested loops over the numbers.", s: UTIL + "\n\n" + M(IN + "int target = in.nextInt();\nint n = in.nextInt();\n// your code here"),
    a: UTIL + "\n\n" + M(IN + R`int target = in.nextInt();
int n = in.nextInt();
Set<Integer> seen = new HashSet<>();
boolean found = false;
for (int i = 0; i < n; i++) {
    int x = in.nextInt();
    if (seen.contains(target - x)) found = true;
    seen.add(x);
}
System.out.println(found);`), t: [["10 4 1 3 7 9", "true"], ["10 3 5 1 2", "false"], ["8 2 4 4", "true"]], h: "For each x, the partner you need is target - x. Check whether you already saw it, then add x.", need: ["HashSet", "Use a HashSet."] } });

L({ id: "threads", title: "Threads and concurrency", x: `
Normally a program does one thing at a time. A **thread** is a worker, and with more threads the program can do a few things at the same time. For example, a game can load files with one thread while another one keeps drawing.

The easy way is to hire a group of workers and give them jobs:

| ExecutorService workers = Executors.newFixedThreadPool(2);
| Future<Integer> answer = workers.submit(() -> 6 * 7);
| System.out.println(answer.get());   // 42
| workers.shutdown();

[[submit]] gives a job to the workers. You get a **Future**, which is a promise of an answer. [[get()]] waits until the answer is ready. At the end, always call [[shutdown()]].

You can also make a thread yourself with [[new Thread(...)]]. Call [[start()]] to run it, and [[join()]] to wait until it finishes.

**The danger.** Say two threads both do [[count++]] at the same moment. Both read 5, both add 1, and both write 6. It should be 7, so one count was lost. When the result depends on who is faster, it is called a **race condition**.

How to fix it:

- Let each thread work on its own numbers, and add them together at the end. This is the best way
- For a counter, use [[AtomicInteger]]. It counts safely
- Write [[synchronized]] before a method. Then only one thread can be inside it at a time`,
  e: R`import java.util.concurrent.*;
import java.util.concurrent.atomic.*;

public class Main {
    static int unsafe = 0;
    static AtomicInteger safe = new AtomicInteger();

    public static void main(String[] args) throws Exception {
        Runnable work = () -> {
            for (int i = 0; i < 100_000; i++) {
                unsafe++;
                safe.incrementAndGet();
            }
        };
        Thread a = new Thread(work), b = new Thread(work);
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("Safe:   " + safe);
        System.out.println("Unsafe: " + unsafe + " (often too low, run it again)");

        ExecutorService pool = Executors.newFixedThreadPool(2);
        Future<Integer> answer = pool.submit(() -> 6 * 7);
        System.out.println(answer.get());
        pool.shutdown();
    }
}`,
  q: [["What is a race condition?", "The result depends on thread timing", ["A thread that is too fast", "A compile error"], "Such bugs come and go, which makes them hard to find."],
    ["What does thread.join() do?", "Waits for that thread to finish", ["Merges two threads", "Starts the thread"], "Without it, main could print before the work is done."]],
  k: { d: "Make [[add()]] safe and finish main: start 4 threads that each call add() 50,000 times, wait for all of them, then print the total.", s: R`import java.util.*;
import java.util.concurrent.atomic.*;

public class Main {
    static int total = 0;

    static void add() {
        total++;
    }

    public static void main(String[] args) throws InterruptedException {
        // your code here
        System.out.println(total);
    }
}`, a: R`import java.util.*;
import java.util.concurrent.atomic.*;

public class Main {
    static AtomicInteger total = new AtomicInteger();

    static void add() {
        total.incrementAndGet();
    }

    public static void main(String[] args) throws InterruptedException {
        List<Thread> threads = new ArrayList<>();
        for (int t = 0; t < 4; t++) {
            Thread thread = new Thread(() -> {
                for (int i = 0; i < 50_000; i++) add();
            });
            threads.add(thread);
            thread.start();
        }
        for (Thread thread : threads) thread.join();
        System.out.println(total);
    }
}`, t: [["", "200000"]], h: "Keep the threads in a list. Start them all in one loop and join them in a second loop. Use AtomicInteger, or add synchronized to add().", need: ["(AtomicInteger\\s+\\w+\\s*=|synchronized)[\\s\\S]*Thread", "Use threads, and make add() safe with AtomicInteger or synchronized."] } });

L({ id: "real-projects", title: "Testing, packages and real projects", x: `
Real programs have many files. Here is how people keep them in order.

- Each public class is in its own file, and the file has the same name: [[Player.java]]
- Files are put in folders called **packages**. The first line of the file says which one: [[package game.enemies;]]
- To use a class from another package, write [[import game.enemies.Boss;]]

**Tools you will hear about:**

- An **IDE**, like IntelliJ, is a smart editor. It finishes words for you and shows your mistakes
- **Maven** and **Gradle** build your program and download libraries, which is code that other people wrote
- **Git** remembers every version of your code, so you can always go back

**Tests are code that checks your code.** With a library called JUnit you write [[assertEquals(4, add(2, 2));]]. It means: I expect 4. Is that what I get? Test normal values, but also strange ones: 0, an empty list, the biggest number. That is where most mistakes hide.

**When something does not work:**

- Read the first line of the error
- Make the problem smaller until you see where it is
- Guess the reason, then check your guess by printing the values
- Do not change random things and hope`,
  e: R`public class Main {
    static int clamp(int value, int min, int max) {
        return Math.max(min, Math.min(max, value));
    }

    static void check(String name, int expected, int actual) {
        String result = expected == actual ? "PASS" : "FAIL";
        System.out.println(result + " " + name + ": expected " + expected + ", got " + actual);
    }

    public static void main(String[] args) {
        check("inside the range", 5, clamp(5, 0, 10));
        check("too low", 0, clamp(-3, 0, 10));
        check("too high", 10, clamp(99, 0, 10));
        check("on the edge", 10, clamp(10, 0, 10));
    }
}`,
  q: [["Which inputs find the most bugs?", "Edges, such as 0, empty and maximum", ["Only typical values", "Random ones only"], "Off-by-one mistakes hide at the edges."],
    ["What do Maven and Gradle do?", "Build the project and download libraries", ["Write tests for you", "Replace Java"], "JUnit usually arrives through one of them."]],
  k: { d: "This method has **two bugs**. Find and fix them. It should return the average of an array, and [[0.0]] for an empty array.", s: R`public class Main {
    static double average(int[] nums) {
        int sum = 0;
        for (int i = 1; i < nums.length; i++) {
            sum += nums[i];
        }
        return sum / nums.length;
    }

    public static void main(String[] args) {
        System.out.println(average(new int[]{4, 5}));
        System.out.println(average(new int[]{10}));
        System.out.println(average(new int[]{}));
    }
}`, a: R`public class Main {
    static double average(int[] nums) {
        if (nums.length == 0) return 0.0;
        int sum = 0;
        for (int i = 0; i < nums.length; i++) {
            sum += nums[i];
        }
        return (double) sum / nums.length;
    }

    public static void main(String[] args) {
        System.out.println(average(new int[]{4, 5}));
        System.out.println(average(new int[]{10}));
        System.out.println(average(new int[]{}));
    }
}`, t: [["", "4.5\n10.0\n0.0"]], h: "Look at where the loop starts and at how two ints divide. The empty array needs its own check too." } });

L({ id: "project-final", title: "Final project: shop manager", project: true, x: `
This is the last project: a small shop. It reads commands, one on each line:

- [[add NAME PRICE AMOUNT]] adds a product. If it already exists, only add to its amount and keep the old price
- [[sell NAME AMOUNT]] sells some, if there are enough
- [[report]] shows all the products
- [[quit]] prints how much money you earned, and stops

**How to split the work:**

- A [[Product]] class. It knows its price and its amount, and makes sure the amount never goes below 0
- A [[Shop]] class. It holds all the products in a [[TreeMap<String, Product>]], so the names are sorted
- [[main]] only reads the commands and prints the results

Start small. Do [[add]] and [[report]] first, and test them. Then do [[sell]], and then the money.

After this, build something of your own. A Minecraft mod is a great next step, because mods are written in Java.`,
  e: UTIL + "\n\n" + M(IN + R`// The command loop: the core idea
while (in.hasNextLine()) {
    String[] p = in.nextLine().split(" ");
    switch (p[0]) {
        case "hello" -> System.out.println("Hi " + p[1]);
        case "double" -> System.out.println(Integer.parseInt(p[1]) * 2);
        case "quit" -> {
            System.out.println("Bye");
            return;
        }
        default -> System.out.println("Unknown command");
    }
}`), in: "hello Maya\ndouble 21\ndance\nquit",
  q: [["Where should the check \"is there enough stock?\" live?", "In the Product or Shop class", ["In main", "In a comment"], "The class that owns the data protects it, whoever calls it."]],
  k: { d: "Build the shop. [[sell]] prints [[Sold]] on success, [[No such product]] if the name is unknown, or [[Only N left]] if there is not enough. [[report]] prints lines like [[apple: 5 at 3]] in alphabetical order, or [[Empty]] if there are no products. [[quit]] prints [[Earned N]].", s: C("// your classes here", IN + "// read and handle the commands", UTIL),
    a: C(R`class Product {
    private final int price;
    private int amount;

    Product(int price) {
        this.price = price;
    }

    void add(int n) {
        amount += n;
    }

    int sell(int n) {
        if (n > amount) throw new IllegalStateException("Only " + amount + " left");
        amount -= n;
        return n * price;
    }

    @Override
    public String toString() {
        return amount + " at " + price;
    }
}

class Shop {
    private final Map<String, Product> products = new TreeMap<>();
    private int earned;

    void add(String name, int price, int amount) {
        products.computeIfAbsent(name, k -> new Product(price)).add(amount);
    }

    void sell(String name, int amount) {
        Product p = products.get(name);
        if (p == null) throw new IllegalStateException("No such product");
        earned += p.sell(amount);
    }

    void report() {
        if (products.isEmpty()) System.out.println("Empty");
        products.forEach((name, p) -> System.out.println(name + ": " + p));
    }

    int getEarned() {
        return earned;
    }
}`, IN + R`Shop shop = new Shop();
while (in.hasNextLine()) {
    String[] p = in.nextLine().split(" ");
    switch (p[0]) {
        case "add" -> shop.add(p[1], Integer.parseInt(p[2]), Integer.parseInt(p[3]));
        case "sell" -> {
            try {
                shop.sell(p[1], Integer.parseInt(p[2]));
                System.out.println("Sold");
            } catch (IllegalStateException e) {
                System.out.println(e.getMessage());
            }
        }
        case "report" -> shop.report();
        case "quit" -> {
            System.out.println("Earned " + shop.getEarned());
            return;
        }
    }
}`, UTIL), t: [["report\nadd pear 4 10\nadd apple 3 5\nadd pear 9 2\nreport\nquit", "Empty\napple: 5 at 3\npear: 12 at 4\nEarned 0"], ["add apple 3 5\nsell apple 2\nsell apple 9\nsell kiwi 1\nsell apple 3\nreport\nquit", "Sold\nOnly 3 left\nNo such product\nSold\napple: 0 at 3\nEarned 15"]], h: "Start with add and report. When they work, write sell, then the money. An exception with the message is a neat way to report a failed sale." } });
}

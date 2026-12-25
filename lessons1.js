// Course content, part 1. In text: [[code]] and **bold**.
// q: [question, right answer, [wrong answers], why]
// k (challenge): d description, s starter, a answer, t tests [input, expected output], h hint, need [regex, message]
globalThis.COURSE = [];
const R = String.raw;
globalThis.unit = (name, about) => COURSE.push({ name, about, lessons: [] });
globalThis.L = (o) => COURSE[COURSE.length - 1].lessons.push(o);
const indent = (s, n) => s.trim().split("\n").map((l) => (l ? " ".repeat(n) + l : l)).join("\n");
// M wraps lines in a main method; MS also sets up a Scanner called in.
globalThis.M = (s) => `public class Main {\n    public static void main(String[] args) {\n${indent(s, 8)}\n    }\n}`;
globalThis.MS = (s) => `import java.util.Scanner;\n\n` + M("Scanner in = new Scanner(System.in);\n" + s.trim());

unit("First steps", "Print, store, calculate, and read input.");

L({ id: "hello", title: "Your first program", x: `
A program is a list of instructions. Java does them one by one, from top to bottom.

Every Java program starts at a place called [[main]]. The lines around it, [[public class Main]] and [[public static void main]], are a frame. For now, just copy them. You will learn what each word means later.

To show text on the screen, use [[System.out.println]]:

| System.out.println("Hi");      // Hi

[[println]] writes the text and goes to a new line. [[print]] writes the text and stays on the same line.

Three small rules:

- End every instruction with [[;]]
- Every [[{]] needs a [[}]] that closes it
- Big and small letters are different: [[System]] works, [[system]] does not

A line that starts with [[//]] is a **comment**. It is a note for people, and Java skips it.`,
  e: M(R`
// Change the text and press Run
System.out.println("Hello, Java!");
System.out.print("Same ");
System.out.print("line");
System.out.println();
System.out.println(2 + 3);`),
  q: [["Where does a Java program start running?", "In the main method", ["At the first line of the file", "In the last class"], "Java looks for main and runs its lines from top to bottom."],
    ["What is wrong with: System.out.println(\"Hi\")", "The semicolon is missing", ["println should be Println", "Nothing"], "Each statement must end with a semicolon."]],
  k: { d: "Print exactly two lines: [[I am learning Java]] and then [[Level 1]].", s: M("// your code here"),
    a: M(R`System.out.println("I am learning Java");
System.out.println("Level 1");`), t: [["", "I am learning Java\nLevel 1"]], h: "Use println twice, once for each line." } });

L({ id: "variables", title: "Variables and types", x: `
A **variable** is a box with a name. You put a value in it and use it later.

In Java you must say what **type** of thing goes in the box:

- [[int]]: a whole number, like [[42]]
- [[double]]: a number with a decimal point, like [[3.5]]
- [[boolean]]: only [[true]] or [[false]]
- [[char]]: one letter or sign, in single quotes, like [['A']]
- [[String]]: text, in double quotes, like [["hello"]]

Write the type only the first time. To change the value later, use just the name:

| int coins = 10;
| coins = 20;
| System.out.println(coins);     // 20

The box keeps its type. A box for whole numbers cannot hold text, so [[int x = "5";]] is an error. The quotes make it text.

Use [[+]] to join text and values: [["Coins: " + coins]].

If a value must never change, write [[final]] before the type.`,
  e: M(R`
String player = "Nova";
int coins = 10;
double speed = 4.5;
boolean alive = true;
final int MAX_COINS = 99;

coins = coins + 5;
System.out.println(player + " has " + coins + "/" + MAX_COINS + " coins");
System.out.println("Speed: " + speed + ", alive: " + alive);`),
  q: [["Which type fits the value 3.99?", "double", ["int", "boolean"], "int only holds whole numbers."],
    ["What does int x = \"5\"; do?", "It fails to compile", ["Stores 5", "Stores 0"], "\"5\" is a String. Java will not put text in an int box."]],
  k: { d: "Create a String [[name]] with [[Rex]], an int [[level]] with [[7]], and a double [[health]] with [[82.5]]. Use them to print [[Rex | level 7 | health 82.5]].", s: M("// create the three variables, then print"),
    a: M(R`String name = "Rex";
int level = 7;
double health = 82.5;
System.out.println(name + " | level " + level + " | health " + health);`), t: [["", "Rex | level 7 | health 82.5"]], h: "Join the pieces with +, and keep the spaces inside the quotes.", need: ["int\\s+level[\\s\\S]*\\+", "Use the variables and + to build the line."] } });

L({ id: "math", title: "Math and casting", x: `
You can use [[+]], [[-]], [[*]] (times) and [[/]] (divide).

**Dividing whole numbers.** When both numbers are ints, the answer is also an int. Java drops everything after the point:

| System.out.println(7 / 2);     // 3
| System.out.println(7 / 2.0);   // 3.5

In the second line one number is a double (2.0), so the answer keeps its decimals.

**What is left over.** [[%]] gives you what is left after dividing. 7 candies for 2 kids: each gets 3, and 1 is left.

| System.out.println(7 % 2);     // 1

This also tells you if a number is even: then [[n % 2]] is 0.

**Changing the type: a cast.** Sometimes you have ints but want a decimal answer. Write the type you want in brackets **before** the value. This is called a **cast**. It means "treat this value as a double".

| int total = 7;
| int count = 2;
| System.out.println(total / count);            // 3
| System.out.println((double) total / count);   // 3.5

It works the other way too. [[(int)]] turns a decimal into a whole number by cutting off the end. It does not round:

| System.out.println((int) 3.9);   // 3

**Short ways to write things:**

- [[x += 5]] adds 5 to x
- [[x++]] adds 1
- [[x--]] takes away 1

Java also has ready tools for math, such as [[Math.max(3, 8)]] (the bigger one), [[Math.min]] (the smaller one), [[Math.abs]] (removes the minus), [[Math.pow]] (power), [[Math.sqrt]] (square root) and [[Math.round]].`,
  e: M(R`
System.out.println(7 / 2);
System.out.println(7 % 2);
System.out.println(7 / 2.0);

int total = 10, count = 4;
System.out.println((double) total / count);
System.out.println(Math.max(3, 9) + " " + Math.sqrt(16));

int xp = 100;
xp += 50;
xp++;
System.out.println(xp);`),
  q: [["What is 9 / 2 in Java?", "4", ["4.5", "5"], "Both are ints, so the decimal part is dropped."],
    ["What does n % 2 == 0 tell you?", "n is even", ["n is half", "n is zero"], "An even number leaves no remainder when divided by 2."]],
  k: { d: "[[seconds]] is 3725. Use [[/]] and [[%]] to print it as hours, minutes and seconds: [[1h 2m 5s]].", s: M("int seconds = 3725;\n// your code here"),
    a: M(R`int seconds = 3725;
int h = seconds / 3600;
int m = seconds % 3600 / 60;
int s = seconds % 60;
System.out.println(h + "h " + m + "m " + s + "s");`), t: [["", "1h 2m 5s"]], h: "Hours are seconds / 3600. The remainder, seconds % 3600, holds the minutes and seconds.", need: ["%", "Calculate the answer with / and %."] } });

L({ id: "strings", title: "Working with Strings", x: `
A **String** is text. Every letter has a position number, called an **index**, and counting starts from **0**. In [["Java"]], J is at 0 and the first a is at 1.

You ask a String to do things by writing a dot and a name:

| String s = "castle";
| System.out.println(s.length());         // 6
| System.out.println(s.charAt(0));        // c
| System.out.println(s.substring(1, 4));  // ast

[[length()]] counts the letters. [[charAt(0)]] gives the letter at position 0. [[substring(1, 4)]] cuts out positions 1, 2 and 3. It stops **before** 4.

More useful ones:

- [[s.toUpperCase()]] makes all the letters big, and [[s.toLowerCase()]] makes them small
- [[s.trim()]] removes spaces at the start and the end
- [[s.replace("a", "b")]] swaps every a for b
- [[s.contains("x")]] tells you if x is inside
- [[s.indexOf("x")]] tells you where x is

These do not change the text itself. They give you a **new** text, so you need to save it: [[s = s.trim();]]

To check if two texts are the same, write [[a.equals(b)]]. Do **not** use [[==]] for text. It can say false even when the letters are the same.`,
  e: M(R`
String word = "Dragon";
System.out.println(word.length());
System.out.println(word.charAt(0));
System.out.println(word.substring(0, 4));
System.out.println(word.toUpperCase());

String typed = new String("Dragon");
System.out.println(typed == word);
System.out.println(typed.equals(word));

System.out.printf("%s costs %.2f%n", word, 9.5);`),
  q: [["What is \"Java\".charAt(1)?", "a", ["J", "v"], "Positions start at 0, so position 1 is the second letter."],
    ["How do you compare two Strings for the same text?", "a.equals(b)", ["a == b", "a = b"], "== compares objects, equals compares the text."]],
  k: { d: "From [[word]], print the first letter in upper case followed by the rest in lower case. For [[jAVA]], print [[Java]].", s: M('String word = "jAVA";\n// your code here'),
    a: M(R`String word = "jAVA";
System.out.println(word.substring(0, 1).toUpperCase() + word.substring(1).toLowerCase());`), t: [["", "Java"]], h: "word.substring(1) gives everything from position 1 to the end.", need: ["substring|charAt", "Build the answer from the word variable."] } });

L({ id: "input", title: "Reading input", x: `
To read what someone types, you need a **Scanner**. Think of it as an ear for your program. Write this line at the very top of the file, so Java knows where to find it: [[import java.util.Scanner;]]

Then make one inside main, and call it [[in]]:

[[Scanner in = new Scanner(System.in);]]

Now you can ask it for things:

- [[in.nextInt()]] reads a whole number
- [[in.nextDouble()]] reads a number with a decimal point
- [[in.next()]] reads one word
- [[in.nextLine()]] reads the whole line, with the spaces

**Watch out.** After [[nextInt()]], the end of that line is still waiting to be read. If [[nextLine()]] comes next, it gets an empty text. The fix is to write [[in.nextLine();]] one extra time in between.

On this site you type the input in the **Input** box before you press Run.`,
  e: MS(R`
System.out.print("Name? ");
String name = in.nextLine();
System.out.print("Age? ");
int age = in.nextInt();
System.out.println();
System.out.println("Hi " + name + ", next year you will be " + (age + 1));`), in: "Maya\n14",
  q: [["Which method reads a full line, spaces included?", "nextLine()", ["next()", "nextInt()"], "next() stops at the first space."],
    ["Why write (age + 1) in brackets when joining with text?", "Otherwise 1 is glued on as text", ["Brackets are always required", "To make it a double"], "\"Age \" + 14 + 1 gives \"Age 141\"."]],
  k: { d: "Read two whole numbers, then print their sum and their average like this: [[Sum: 7]] and [[Average: 3.5]].", s: MS("// your code here"),
    a: MS(R`int a = in.nextInt();
int b = in.nextInt();
System.out.println("Sum: " + (a + b));
System.out.println("Average: " + (a + b) / 2.0);`), t: [["3 4", "Sum: 7\nAverage: 3.5"], ["10 20", "Sum: 30\nAverage: 15.0"]], h: "Divide by 2.0, not 2, to keep the decimals. Do not print a question first." } });

unit("Decisions and loops", "Make programs choose and repeat.");

L({ id: "if", title: "if and else", x: `
[[if]] means: do this only when something is true.

| int score = 70;
| if (score >= 90) {
|     System.out.println("Great");
| } else if (score >= 55) {
|     System.out.println("Pass");      // Pass
| } else {
|     System.out.println("Fail");
| }

Java checks from top to bottom. It runs the **first** part that is true and skips the rest. So put the hardest check first.

[[else if]] means "if not, try this". [[else]] means "if nothing above was true".

To compare numbers:

- [[==]] equal, and [[!=]] not equal
- [[<]] smaller, and [[>]] bigger
- [[<=]] smaller or equal, and [[>=]] bigger or equal

Be careful: one [[=]] puts a value in a variable. Two [[==]] ask if things are equal.

There is also a short way to choose between two values: [[score > 50 ? "ok" : "no"]]. Read it as: is the score above 50? If yes, "ok". If not, "no".`,
  e: M(R`
int score = 82;

if (score >= 90) {
    System.out.println("Gold");
} else if (score >= 70) {
    System.out.println("Silver");
} else {
    System.out.println("Try again");
}

String result = score >= 60 ? "pass" : "fail";
System.out.println(result);`),
  q: [["What is the difference between = and ==?", "= stores, == compares", ["They are the same", "= compares, == stores"], "if (x = 5) does not even compile for an int."],
    ["Score is 95. The checks are >= 70 first, then >= 90. Which block runs?", "The >= 70 block", ["The >= 90 block", "Both"], "Only the first true condition runs."]],
  k: { d: "Read a temperature (int). Print [[Hot]] for 30 or more, [[Nice]] for 15 to 29, and [[Cold]] below 15.", s: MS("int temp = in.nextInt();\n// your code here"),
    a: MS(R`int temp = in.nextInt();
if (temp >= 30) {
    System.out.println("Hot");
} else if (temp >= 15) {
    System.out.println("Nice");
} else {
    System.out.println("Cold");
}`), t: [["35", "Hot"], ["30", "Hot"], ["15", "Nice"], ["-2", "Cold"]], h: "Check for 30 first. After that, else if only needs temp >= 15." } });

L({ id: "logic", title: "Combining conditions", x: `
Sometimes you need to check two things together.

- [[a && b]] means **and**: both must be true
- [[a || b]] means **or**: at least one must be true
- [[!a]] means **not**: it turns true into false, and false into true

| int age = 14;
| System.out.println(age >= 13 && age <= 19);   // true
| System.out.println(age < 5 || age > 100);     // false

To check that a number is between 1 and 10, write two checks: [[x >= 1 && x <= 10]]. The short form [[1 <= x <= 10]] does not work in Java.

**Java is a bit lazy, and that is good.** With [[a && b]], if a is false, the answer must be false, so Java does not even look at b. This is called **short-circuiting**. It can save you from a crash:

[[x != 0 && 10 / x > 1]]

If x is 0, Java stops at the first part, so it never divides by zero.`,
  e: M(R`
int age = 14;
boolean hasTicket = true;

if (age >= 12 && hasTicket) {
    System.out.println("Welcome to the ride");
}
if (age < 5 || age > 80) {
    System.out.println("Free entry");
}

int x = 0;
System.out.println(x != 0 && 10 / x > 1);
System.out.println(!hasTicket);`),
  q: [["When is a || b false?", "Only when both are false", ["When one is false", "Never"], "One true is enough to make || true."],
    ["What does short-circuiting mean for a && b?", "If a is false, b is not checked", ["b is checked first", "Both always run"], "false && anything is false, so Java stops."]],
  k: { d: "Read a year. Print [[true]] if it is a leap year, otherwise [[false]]. A leap year divides by 4, but not by 100, unless it also divides by 400.", s: MS("int year = in.nextInt();\n// your code here"),
    a: MS(R`int year = in.nextInt();
boolean leap = (year % 4 == 0 && year % 100 != 0) || year % 400 == 0;
System.out.println(leap);`), t: [["2024", "true"], ["1900", "false"], ["2000", "true"], ["2023", "false"]], h: "Divides by 4 means year % 4 == 0. Join the parts with && and ||." } });

L({ id: "switch", title: "switch", x: `
[[switch]] is for when you compare **one** variable with many options. It is easier to read than a long list of [[else if]].

| int day = 7;
| switch (day) {
|     case 1 -> System.out.println("Sunday");
|     case 7 -> System.out.println("Saturday");   // Saturday
|     default -> System.out.println("Another day");
| }

Each [[case]] is one option. [[default]] runs when no case fits. If two options do the same thing, put them together: [[case 6, 7 ->]].

A switch can also **give you a value**, and you put it in a variable:

| int month = 2;
| int days = switch (month) {
|     case 2 -> 28;
|     case 4, 6, 9, 11 -> 30;
|     default -> 31;
| };
| System.out.println(days);   // 28

Notice the [[;]] after the last [[}]]. This kind needs a [[default]], because there must always be an answer.

In older code you will see [[case 1:]] with a colon. There you must write [[break;]] at the end of every case. If you forget it, Java keeps going into the next case.`,
  e: M(R`
int day = 6;
String type = switch (day) {
    case 6, 7 -> "weekend";
    case 1, 2, 3, 4, 5 -> "weekday";
    default -> "not a day";
};
System.out.println(type);

String move = "left";
switch (move) {
    case "left" -> System.out.println("x goes down");
    case "right" -> System.out.println("x goes up");
    default -> System.out.println("no move");
}`),
  q: [["What happens in old-style switch if you forget break?", "It continues into the next case", ["It does not compile", "The switch restarts"], "This is called fall-through. Arrow cases do not have it."],
    ["When does default run?", "When no case matches", ["Always at the end", "Before the cases"], "default is the else of a switch."]],
  k: { d: "Build a calculator. Read an int, an operator ([[+]], [[-]] or [[*]]) and another int, separated by spaces. Print the result, or [[Unknown]] for any other operator.", s: MS("int a = in.nextInt();\nString op = in.next();\nint b = in.nextInt();\n// your code here"),
    a: MS(R`int a = in.nextInt();
String op = in.next();
int b = in.nextInt();
switch (op) {
    case "+" -> System.out.println(a + b);
    case "-" -> System.out.println(a - b);
    case "*" -> System.out.println(a * b);
    default -> System.out.println("Unknown");
}`), t: [["4 + 5", "9"], ["4 - 9", "-5"], ["6 * 7", "42"], ["1 ? 2", "Unknown"]], h: "switch (op) with cases \"+\", \"-\", \"*\" and default.", need: ["switch", "Use a switch."] } });

L({ id: "while", title: "while loops", x: `
A **loop** repeats code. [[while]] repeats as long as something is true:

| int health = 3;
| while (health > 0) {
|     System.out.println(health);
|     health--;
| }

This prints 3, 2, 1. Then health is 0, so the loop stops.

Something inside the loop must change, like [[health--]] here. If nothing changes, the loop never ends. On this site Java is stopped after 10 seconds if that happens.

There is also [[do { ... } while (...);]]. It runs the code first and checks **after**, so it always runs at least once.

Use while when you do not know how many times you will need. For example: keep reading until the user types 0.`,
  e: M(R`
int health = 50;
int hits = 0;
while (health > 0) {
    health -= 15;
    hits++;
    System.out.println("Hit " + hits + ", health " + health);
}

int n = 100;
do {
    System.out.println("This runs once anyway");
} while (n < 10);`),
  q: [["How many times does do-while run at minimum?", "1", ["0", "2"], "The check comes after the block."],
    ["What usually causes an endless loop?", "Nothing in the loop changes the condition", ["Too many prints", "A missing import"], "Check that the loop variable really moves toward the end."]],
  k: { d: "Read numbers until you meet a [[0]]. Then print the total of all of them.", s: MS("int sum = 0;\n// your code here"),
    a: MS(R`int sum = 0;
int n = in.nextInt();
while (n != 0) {
    sum += n;
    n = in.nextInt();
}
System.out.println(sum);`), t: [["5 10 2 0", "17"], ["0", "0"], ["-3 3 8 0", "8"]], h: "Read one number before the loop, and the next one at the end of each round." } });

L({ id: "for", title: "for loops", x: `
Use [[for]] when you know how many times to repeat.

| for (int i = 0; i < 3; i++) {
|     System.out.println(i);
| }

This prints 0, 1, 2. The line has three parts, with [[;]] between them:

- **Start:** [[int i = 0]] makes a counter that begins at 0
- **Keep going while:** [[i < 3]]
- **After each round:** [[i++]] adds 1

So [[i < 3]] runs 3 times. We start from 0 because positions in text and arrays also start from 0.

The last part can be something else: [[i += 2]] jumps by 2, and [[i--]] counts down.

The counter [[i]] only exists inside the loop. After the [[}]] it is gone.`,
  e: M(R`
for (int i = 0; i < 5; i++) {
    System.out.print(i + " ");
}
System.out.println();

for (int i = 10; i > 0; i -= 3) {
    System.out.print(i + " ");
}
System.out.println();

String word = "code";
for (int i = 0; i < word.length(); i++) {
    System.out.println(i + ": " + word.charAt(i));
}`),
  q: [["How many times does for (int i = 0; i < 4; i++) run?", "4", ["3", "5"], "i takes the values 0, 1, 2 and 3."],
    ["Which loop fits \"repeat exactly 20 times\"?", "for", ["while only", "switch"], "for is made for a known number of rounds."]],
  k: { d: "FizzBuzz, the famous interview question. Read n. For each number from 1 to n print [[FizzBuzz]] if it divides by 3 and 5, [[Fizz]] if only by 3, [[Buzz]] if only by 5, and otherwise the number.", s: MS("int n = in.nextInt();\n// your code here"),
    a: MS(R`int n = in.nextInt();
for (int i = 1; i <= n; i++) {
    if (i % 15 == 0) {
        System.out.println("FizzBuzz");
    } else if (i % 3 == 0) {
        System.out.println("Fizz");
    } else if (i % 5 == 0) {
        System.out.println("Buzz");
    } else {
        System.out.println(i);
    }
}`), t: [["5", "1\n2\nFizz\n4\nBuzz"], ["15", "1\n2\nFizz\n4\nBuzz\nFizz\n7\n8\nFizz\nBuzz\n11\nFizz\n13\n14\nFizzBuzz"]], h: "Check for both 3 and 5 first, otherwise Fizz catches 15." } });

L({ id: "nested", title: "Nested loops, break, continue", x: `
You can put a loop inside another loop. This is how you draw a grid with rows and columns.

| for (int row = 0; row < 2; row++) {
|     for (int col = 0; col < 3; col++) {
|         System.out.print("*");
|     }
|     System.out.println();
| }

This prints two lines of three stars. For **each** row, the inner loop does **all** its columns. So the star is printed 2 times 3, which is 6 times.

Two words help you control a loop:

- [[break]] stops the loop right now
- [[continue]] skips the rest of this round and goes to the next one

If you use them in the inner loop, they affect only the inner loop.`,
  e: M(R`
for (int row = 1; row <= 3; row++) {
    for (int col = 1; col <= 4; col++) {
        System.out.print(row * col + "\t");
    }
    System.out.println();
}

for (int i = 1; i <= 10; i++) {
    if (i == 3) continue;
    if (i == 6) break;
    System.out.print(i + " ");
}`),
  q: [["An outer loop runs 3 times and the inner one 4 times. How often does the inner body run?", "12", ["7", "4"], "The inner loop runs fully for every outer round: 3 * 4."],
    ["What does continue do?", "Skips to the next round", ["Ends the loop", "Restarts the program"], "break is the one that ends the loop."]],
  k: { d: "Read a height and print a staircase of [[#]]. For 3, print one [[#]], then two, then three, each on its own line.", s: MS("int height = in.nextInt();\n// your code here"),
    a: MS(R`int height = in.nextInt();
for (int row = 1; row <= height; row++) {
    for (int i = 0; i < row; i++) {
        System.out.print("#");
    }
    System.out.println();
}`), t: [["3", "#\n##\n###"], ["5", "#\n##\n###\n####\n#####"]], h: "In row number row, the inner loop runs row times. Then call println() to end the line." } });

unit("Methods and arrays", "Organize code and handle lots of data.");

L({ id: "methods", title: "Writing methods", x: `
A **method** is a piece of code with a name. You write it once and use it many times. [[println]] is a method that someone else wrote. Now you will write your own.

| static int add(int a, int b) {
|     return a + b;
| }

Read the first line like this:

- [[int]]: the answer will be a whole number
- [[add]]: the name you chose
- [[(int a, int b)]]: it needs two whole numbers to work. These are called **parameters**

[[return]] gives the answer back, and the method ends there. To use it, write its name with values: [[int sum = add(2, 3);]] and sum is 5.

If a method only does something and has no answer to give back, write [[void]] in place of the type.

Put methods inside the class but **outside** main. For now, start each one with the word [[static]]. The lesson called static explains why.`,
  e: R`public class Main {
    static void greet(String name) {
        System.out.println("Hello " + name);
    }

    static int square(int n) {
        return n * n;
    }

    public static void main(String[] args) {
        greet("Noa");
        greet("Adam");
        int result = square(5) + square(2);
        System.out.println(result);
    }
}`,
  q: [["What does void mean?", "The method returns nothing", ["The method is empty", "The method is private"], "greet prints something but gives no value back."],
    ["What happens after return runs?", "The method ends", ["The next line runs", "The program ends"], "Code after return in the same block can never run."]],
  k: { d: "Write a method [[isPrime(int n)]] that returns a boolean. A prime is bigger than 1 and divides only by 1 and itself. Main is ready.", s: R`import java.util.Scanner;

public class Main {
    static boolean isPrime(int n) {
        // your code here
        return false;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.println(isPrime(in.nextInt()));
    }
}`, a: R`import java.util.Scanner;

public class Main {
    static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.println(isPrime(in.nextInt()));
    }
}`, t: [["7", "true"], ["1", "false"], ["9", "false"], ["2", "true"], ["97", "true"]], h: "Loop from 2 up. If any number divides n, return false at once. Return true only after the loop." } });

L({ id: "scope", title: "Scope and overloading", x: `
**Where does a variable live?** Only between the [[{ }]] where you made it. That area is called its **scope**. Two methods can each have an [[x]], and they are two different boxes.

**A method gets a copy.** When you send an int to a method, the method gets its own copy. If it changes the copy, your variable stays the same:

| static void zero(int n) {
|     n = 0;
| }

| int coins = 5;
| zero(coins);
| System.out.println(coins);   // 5

If you want a new value back, use [[return]].

**Two methods with the same name.** This is allowed if they take different parameters. It is called **overloading**. For example, one [[add]] for two numbers and another [[add]] for three. Java looks at what you send and picks the one that fits.`,
  e: R`public class Main {
    static void tryToChange(int n) {
        n = 999;
    }

    static int area(int side) {
        return side * side;
    }

    static int area(int width, int height) {
        return width * height;
    }

    public static void main(String[] args) {
        int n = 5;
        tryToChange(n);
        System.out.println(n);
        System.out.println(area(4));
        System.out.println(area(4, 6));
    }
}`,
  q: [["A method sets its int parameter to 0. What happens to the caller's variable?", "Nothing", ["It becomes 0", "It is deleted"], "The method received a copy."],
    ["What makes two methods overloaded?", "Same name, different parameters", ["Same name, different return type only", "Different names"], "The return type alone is not enough for Java to choose."]],
  k: { d: "Write two methods named [[biggest]]: one takes 2 ints, the other takes 3 ints. Make the second one use the first.", s: R`import java.util.Scanner;

public class Main {
    // write both biggest methods here

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int a = in.nextInt(), b = in.nextInt(), c = in.nextInt();
        System.out.println(biggest(a, b));
        System.out.println(biggest(a, b, c));
    }
}`, a: R`import java.util.Scanner;

public class Main {
    static int biggest(int a, int b) {
        return a > b ? a : b;
    }

    static int biggest(int a, int b, int c) {
        return biggest(biggest(a, b), c);
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int a = in.nextInt(), b = in.nextInt(), c = in.nextInt();
        System.out.println(biggest(a, b));
        System.out.println(biggest(a, b, c));
    }
}`, t: [["1 2 3", "2\n3"], ["9 4 6", "9\n9"], ["-5 -2 -8", "-2\n-2"]], h: "The biggest of three is the biggest of (the biggest of a and b) and c." } });

L({ id: "arrays", title: "Arrays", x: `
An **array** is a row of boxes with one name. All the boxes hold the same type, and you cannot add more boxes later.

| int[] scores = {90, 75, 60};
| System.out.println(scores[0]);       // 90
| scores[0] = 95;
| System.out.println(scores[0]);       // 95
| System.out.println(scores.length);   // 3

The number in [[[ ]]] is the position, and it starts from 0. With 3 boxes, the positions are 0, 1 and 2. So the last one is always [[length - 1]]. If you go past it, the program crashes with [[ArrayIndexOutOfBoundsException]].

[[new int[5]]] makes 5 boxes, and each one holds 0.

To go over all the values, use this short loop. Read it as "for each s in scores":

| int[] scores = {90, 75};
| for (int s : scores) {
|     System.out.println(s);
| }

If you also need the position, use a normal [[for]] with [[i]].

Two helpers: [[Arrays.toString(scores)]] turns the array into text you can print, and [[Arrays.sort(scores)]] puts it in order.`,
  e: R`import java.util.Arrays;

` + M(R`
int[] scores = {90, 75, 60};
scores[1] = 80;
System.out.println(scores[0] + " " + scores.length);

int sum = 0;
for (int s : scores) {
    sum += s;
}
System.out.println("Average: " + (double) sum / scores.length);

Arrays.sort(scores);
System.out.println(Arrays.toString(scores));`),
  q: [["An array has length 5. What is the last valid position?", "4", ["5", "6"], "Positions go from 0 to length - 1."],
    ["When do you need a normal for loop instead of for-each?", "When you need the position", ["When you add numbers", "Never"], "for-each gives you values but not positions."]],
  k: { d: "Read a count n, then n numbers into an array. Print the biggest number, then print all the numbers in reverse order, separated by spaces.", s: MS("int n = in.nextInt();\nint[] nums = new int[n];\n// your code here"),
    a: MS(R`int n = in.nextInt();
int[] nums = new int[n];
for (int i = 0; i < n; i++) {
    nums[i] = in.nextInt();
}
int max = nums[0];
for (int x : nums) {
    if (x > max) max = x;
}
System.out.println(max);
for (int i = n - 1; i >= 0; i--) {
    System.out.print(nums[i] + " ");
}`), t: [["4 3 9 1 5", "9\n5 1 9 3"], ["3 -7 -2 -9", "-2\n-9 -2 -7"]], h: "Start max at nums[0], not 0, or a list of negative numbers gives a wrong answer." } });

L({ id: "grids", title: "2D arrays", x: `
A **grid** is a table, like a chess board. In Java it is an array of arrays.

| int[][] grid = new int[3][4];
| grid[1][2] = 5;
| System.out.println(grid.length);      // 3
| System.out.println(grid[0].length);   // 4

[[new int[3][4]]] means 3 rows and 4 columns. The **row** always comes first and the column second. So [[grid[1][2]]] is row 1, column 2.

[[grid.length]] is how many rows there are. [[grid[0].length]] is how many columns.

To visit every box, use a loop inside a loop: rows outside, columns inside.

In games you often look at the box next to you. First check that it is really inside the grid, or the program crashes: [[r >= 0 && r < rows && c >= 0 && c < cols]].`,
  e: M(R`
char[][] map = {
    {'.', '.', '#'},
    {'.', 'P', '.'},
    {'#', '.', 'X'}
};

for (int r = 0; r < map.length; r++) {
    for (int c = 0; c < map[r].length; c++) {
        System.out.print(map[r][c] + " ");
        if (map[r][c] == 'P') {
            System.out.print("<- player ");
        }
    }
    System.out.println();
}`),
  q: [["In grid[2][5], what is the 5?", "The column", ["The row", "The value"], "Row first, then column."],
    ["What is grid.length for new int[3][4]?", "3", ["4", "12"], "The outer array holds the 3 rows."]],
  k: { d: "Read rows and cols, then the grid of numbers. Print the sum of each row on its own line.", s: MS("int rows = in.nextInt();\nint cols = in.nextInt();\nint[][] grid = new int[rows][cols];\n// your code here"),
    a: MS(R`int rows = in.nextInt();
int cols = in.nextInt();
int[][] grid = new int[rows][cols];
for (int r = 0; r < rows; r++) {
    for (int c = 0; c < cols; c++) {
        grid[r][c] = in.nextInt();
    }
}
for (int[] row : grid) {
    int sum = 0;
    for (int x : row) sum += x;
    System.out.println(sum);
}`), t: [["2 3\n1 2 3\n4 5 6", "6\n15"], ["3 1\n7\n0\n-2", "7\n0\n-2"]], h: "Set sum back to 0 at the start of every row." } });

L({ id: "stringbuilder", title: "Text processing", x: `
A String can never change. When you write [[s += "x"]], Java builds a whole new text each time. In a big loop that gets slow.

A **StringBuilder** is text that **can** change:

| StringBuilder sb = new StringBuilder();
| sb.append("ab");
| sb.append("c");
| sb.reverse();
| System.out.println(sb.toString());   // cba

[[append]] adds to the end. [[reverse]] turns it around. [[toString()]] gives you a normal String when you finish.

**Cutting and gluing text:**

- [["a b c".split(" ")]] cuts the text at every space and gives you an array of 3 pieces
- [[String.join("-", parts)]] glues the pieces together with a - between them

**Text and numbers:** [[Integer.parseInt("42")]] turns the text "42" into the number 42.

**Checking one letter:** [[Character.isDigit(c)]] asks if it is a digit, and [[Character.isLetter(c)]] asks if it is a letter.

**A char is secretly a number.** That is why you can do math with letters:

| System.out.println((char) ('a' + 1));   // b
| System.out.println('7' - '0');          // 7

The second line is a trick that turns the sign '7' into the number 7.`,
  e: M(R`
StringBuilder sb = new StringBuilder();
for (char c = 'a'; c <= 'f'; c++) {
    sb.append(c);
}
System.out.println(sb);
System.out.println(sb.reverse());

String[] parts = "red,green,blue".split(",");
System.out.println(parts[1]);
System.out.println(String.join(" + ", parts));
System.out.println(Integer.parseInt("40") + 2);`),
  q: [["Why use StringBuilder in a big loop?", "It changes in place instead of making new Strings", ["It prints faster", "Strings cannot be joined in loops"], "Each += on a String copies all the text again."],
    ["What is \"a-b-c\".split(\"-\").length?", "3", ["2", "5"], "It gives the array a, b, c."]],
  k: { d: "Read one line. Print [[true]] if it is a palindrome (the same backwards), ignoring spaces and capital letters. Otherwise print [[false]].", s: MS("String line = in.nextLine();\n// your code here"),
    a: MS(R`String line = in.nextLine();
String clean = line.replace(" ", "").toLowerCase();
String back = new StringBuilder(clean).reverse().toString();
System.out.println(clean.equals(back));`), t: [["Never odd or even", "true"], ["Java", "false"], ["Level", "true"]], h: "Clean the text first, then compare it with its reverse using equals." } });

L({ id: "recursion", title: "Recursion", x: `
A method can use **itself**. This is called **recursion**.

| static int factorial(int n) {
|     if (n == 0) return 1;
|     return n * factorial(n - 1);
| }

It always needs two parts:

- **When to stop.** Here: if n is 0, the answer is 1. This is called the **base case**
- **A smaller step.** Here: solve the same problem for n - 1

Follow it for 3: it is 3 times factorial(2). That is 2 times factorial(1). That is 1 times factorial(0), which is 1. So the answer is 3 * 2 * 1 = 6.

Each call waits for the one inside it. If you forget when to stop, the waiting calls pile up and the program crashes with [[StackOverflowError]].

Use recursion for things inside things, like folders inside folders, or a maze with many paths. For simple counting, use a normal loop.`,
  e: R`public class Main {
    static int factorial(int n) {
        if (n <= 1) return 1;
        return n * factorial(n - 1);
    }

    static void countdown(int n) {
        if (n == 0) {
            System.out.println("Liftoff");
            return;
        }
        System.out.println(n);
        countdown(n - 1);
    }

    public static void main(String[] args) {
        System.out.println(factorial(5));
        countdown(3);
    }
}`,
  q: [["What is a base case?", "The case that stops the recursion", ["The first call", "The biggest input"], "Without it the method calls itself until the stack is full."],
    ["Which error does endless recursion cause?", "StackOverflowError", ["NullPointerException", "A compile error"], "Every waiting call takes space on the stack."]],
  k: { d: "Write a recursive method [[sumDigits(int n)]] that adds the digits of n. For 482, the answer is 14. Do not use a loop.", s: R`import java.util.Scanner;

public class Main {
    static int sumDigits(int n) {
        // your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.println(sumDigits(in.nextInt()));
    }
}`, a: R`import java.util.Scanner;

public class Main {
    static int sumDigits(int n) {
        if (n < 10) return n;
        return n % 10 + sumDigits(n / 10);
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.println(sumDigits(in.nextInt()));
    }
}`, t: [["482", "14"], ["7", "7"], ["99999", "45"]], h: "n % 10 is the last digit, and n / 10 is the number without it.", need: ["sumDigits\\s*\\(\\s*n\\s*/", "Call sumDigits again with a smaller number."] } });

L({ id: "project-hunt", title: "Project: treasure hunt", project: true, x: `
You will build a small game with everything you learned so far.

**The game:** there is a map of 5 rows and 5 columns. The player starts at row 0, column 0. The treasure is hidden at row 3, column 2.

Each move is one letter: [[U]] up, [[D]] down, [[L]] left, [[R]] right. Row 0 is at the top, so moving **down** makes the row number **bigger**.

If a move would go off the map, the player stays in place. It still counts as a move.

**A tip for bigger programs:** first write the steps as comments, in your own words. Then turn one comment at a time into code, and press Run after each one. It is much easier to find a mistake in 3 new lines than in 40.`,
  e: M(R`
// Moving inside borders: the core idea
int col = 0;
String moves = "RRLLL";
for (char m : moves.toCharArray()) {
    if (m == 'R' && col < 4) col++;
    if (m == 'L' && col > 0) col--;
    System.out.println(m + " -> column " + col);
}`),
  q: [["Row 0 is the top. What does moving down do to the row?", "row + 1", ["row - 1", "col + 1"], "Rows grow from top to bottom, just like lines printed on the screen."]],
  k: { d: "Read one word of moves. Stop as soon as the player reaches the treasure and print [[Found in N moves]]. If the moves run out first, print [[Lost at R,C]] with the final row and column.", s: MS("String moves = in.next();\nint row = 0, col = 0;\n// 1. go over every move\n// 2. change row or col, but stay inside 0..4\n// 3. check for the treasure at 3,2"),
    a: MS(R`String moves = in.next();
int row = 0, col = 0;
int count = 0;
boolean found = false;
for (char m : moves.toCharArray()) {
    count++;
    switch (m) {
        case 'U' -> row = Math.max(0, row - 1);
        case 'D' -> row = Math.min(4, row + 1);
        case 'L' -> col = Math.max(0, col - 1);
        case 'R' -> col = Math.min(4, col + 1);
    }
    if (row == 3 && col == 2) {
        found = true;
        break;
    }
}
if (found) {
    System.out.println("Found in " + count + " moves");
} else {
    System.out.println("Lost at " + row + "," + col);
}`), t: [["DDDRR", "Found in 5 moves"], ["ULDDDRRUUU", "Found in 7 moves"], ["RRRRRR", "Lost at 0,4"]], h: "Keep a boolean found. Set it to true and break when row is 3 and col is 2." } });

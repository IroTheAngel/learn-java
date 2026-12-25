// Side unit: extra exercises.
// Same format as lessons1.js, plus date (when the class did it), read (core lessons to open first)
// and probe (hidden test lines using t(name, ok) and cap(() -> ...), see lessons3.js).
{
const R = String.raw;
const C = (classes, main, imports = "") => (imports ? imports + "\n\n" : "") + classes.trim() + "\n\n" + M(main);
// Main with extra static methods above the main method.
const S = (methods, main) => `public class Main {\n${methods.trim().split("\n").map((l) => (l ? "    " + l : l)).join("\n")}\n\n` + M(main).split("\n").slice(1).join("\n");

unit("Extra practice", "More exercises, with automatic checks.");
Object.assign(COURSE[COURSE.length - 1], { side: true });

L({ id: "cp-change", title: "Cash register", read: ["math"], x: `
A cash register should give change with as few coins and notes as possible. The trick is to start with the biggest one.

- [[change / 50]] tells you how many 50s fit
- [[change % 50]] tells you what is left after them

Then do the same with the next size, using what is left.`,
  e: M(R`int minutes = 135;
int hours = minutes / 60;
minutes = minutes % 60;
System.out.println(hours + " hours and " + minutes + " minutes");`),
  q: [["What is 87 % 50?", "37", ["1", "1.74"], "50 fits once into 87, and 37 is left over."],
    ["Why start with the biggest note?", "It uses the fewest notes and coins", ["Java requires it", "Division only works on big numbers"], "Every 50 you use replaces several smaller coins."]],
  k: { d: "Read the change as an int. Print how many of each you need, one per line, for 50, 20, 10, 5 and 1. Print a line for each size, even when the count is 0.",
    s: MS("int change = in.nextInt();\n// your code here"),
    a: MS(R`int change = in.nextInt();
System.out.println("50: " + change / 50);
change = change % 50;
System.out.println("20: " + change / 20);
change = change % 20;
System.out.println("10: " + change / 10);
change = change % 10;
System.out.println("5: " + change / 5);
change = change % 5;
System.out.println("1: " + change);`),
    t: [["87", "50: 1\n20: 1\n10: 1\n5: 1\n1: 2"], ["40", "50: 0\n20: 2\n10: 0\n5: 0\n1: 0"], ["199", "50: 3\n20: 2\n10: 0\n5: 1\n1: 4"]],
    h: "After each size, update the variable: change = change % 50;" } });

L({ id: "cp-digits", title: "Digits in a loop", read: ["while", "math"], x: `
You can take a number apart without turning it into a String:
- [[n % 10]] is the last digit
- [[n / 10]] is the number without its last digit

Repeat both while [[n > 0]] and you visit every digit, from right to left.

To **build** a number, push the old digits left and add the new one: [[result = result * 10 + digit]].`,
  e: M(R`int n = 4829;
int count = 0;
while (n > 0) {
    System.out.println("digit: " + n % 10);
    n = n / 10;
    count++;
}
System.out.println(count + " digits");`),
  q: [["What is 4829 / 10 in Java?", "482", ["482.9", "9"], "Dividing two ints drops the decimals."],
    ["result is 43 and digit is 2. What is result * 10 + digit?", "432", ["45", "450"], "430 + 2 is 432."]],
  k: { d: "Read a positive int. Print the sum of its digits, and then the number reversed. Build the reversed number as an int, do not print it digit by digit.",
    s: MS("int n = in.nextInt();\nint sum = 0;\nint reversed = 0;\n// your loop here\n\nSystem.out.println(\"Sum: \" + sum);\nSystem.out.println(\"Reversed: \" + reversed);"),
    a: MS(R`int n = in.nextInt();
int sum = 0;
int reversed = 0;
while (n > 0) {
    int digit = n % 10;
    sum += digit;
    reversed = reversed * 10 + digit;
    n = n / 10;
}
System.out.println("Sum: " + sum);
System.out.println("Reversed: " + reversed);`),
    t: [["4829", "Sum: 23\nReversed: 9284"], ["1234", "Sum: 10\nReversed: 4321"], ["7", "Sum: 7\nReversed: 7"]],
    h: "Inside the loop: take the digit with % 10, use it twice, then remove it with / 10." } });

L({ id: "cp-average", title: "Average until -999", read: ["while"], x: `
Sometimes you do not know how many numbers will come. A special value, here [[-999]], tells the loop to stop. It is a signal, so it must not be counted.

A handy shape: read the first number **before** the loop, and read the next one at the **end** of each round.

For an average you need two variables: the total and how many numbers you added. Divide by a double, or the decimals disappear.`,
  e: MS(R`int longWords = 0;
String word = in.next();
while (!word.equals("stop")) {
    if (word.length() > 4) {
        longWords++;
    }
    word = in.next();
}
System.out.println("Long words: " + longWords);`), in: "sun mountain sky castle stop",
  q: [["Why read the next number at the end of the loop?", "So -999 is checked before it is used", ["To save memory", "Scanner only works there"], "The loop goes back to its condition right after reading."],
    ["total is the int 10 and count is the int 4. What is total / count?", "2", ["2.5", "3"], "Two ints give an int. Use (double) total / count."]],
  k: { d: "Read ints until [[-999]]. Ignore every negative number. Print the average of the positive ones like [[Average: 5.0]]. If there were none, print [[No positive numbers]].",
    s: MS("// your code here"),
    a: MS(R`int total = 0;
int count = 0;
int n = in.nextInt();
while (n != -999) {
    if (n > 0) {
        total += n;
        count++;
    }
    n = in.nextInt();
}
if (count == 0) {
    System.out.println("No positive numbers");
} else {
    System.out.println("Average: " + (double) total / count);
}`),
    t: [["4 -2 6 -999", "Average: 5.0"], ["1 2 -999", "Average: 1.5"], ["-5 -8 -999", "No positive numbers"], ["-999", "No positive numbers"]],
    h: "Only add to total and count when n > 0. Check count == 0 before you divide." } });

L({ id: "cp-caesar", title: "Caesar cipher", read: ["methods", "stringbuilder"], x: `
A Caesar cipher hides a message by moving every letter. In Java a [[char]] is really a number, so you can do math with it.

[[(char) (c + 1)]] is the next letter. The brackets with [[char]] turn the number back into a letter.

The end of the alphabet needs care: after [[z]] comes [[a]] again.

To build the answer, start with an empty String and add one letter each round.`,
  e: M(R`char c = 'a';
System.out.println(c + 1);
System.out.println((char) (c + 1));

String word = "java";
String loud = "";
for (int i = 0; i < word.length(); i++) {
    loud += Character.toUpperCase(word.charAt(i)) + "!";
}
System.out.println(loud);`),
  q: [["What does System.out.println('a' + 1) print?", "98", ["b", "a1"], "'a' is the number 97. Cast with (char) to get a letter."],
    ["How do you get the letter at position i?", "word.charAt(i)", ["word[i]", "word.get(i)"], "word[i] is Python. Java uses charAt."]],
  k: { d: "Write a static method [[encode(String text)]] that returns the text with every letter moved one step forward, and [[z]] becoming [[a]]. The text has only lower case letters and spaces. Spaces stay as they are.",
    s: S("// write encode here", R`System.out.println(encode("abc xyz"));`),
    a: S(R`static String encode(String text) {
    String result = "";
    for (int i = 0; i < text.length(); i++) {
        char c = text.charAt(i);
        if (c == ' ') {
            result += c;
        } else if (c == 'z') {
            result += 'a';
        } else {
            result += (char) (c + 1);
        }
    }
    return result;
}`, R`System.out.println(encode("abc xyz"));`), t: [],
    probe: R`t("abc becomes bcd", "bcd".equals(LearnerMain.encode("abc")));
t("z becomes a", "ab".equals(LearnerMain.encode("za")));
t("Spaces stay spaces", "ij uifsf".equals(LearnerMain.encode("hi there")));
t("An empty text stays empty", "".equals(LearnerMain.encode("")));`,
    h: "Check for the space and for 'z' first. Everything else is (char) (c + 1)." } });

L({ id: "cp-anagram", title: "Anagrams", read: ["arrays", "methods"], x: `
Two words are **anagrams** when they use exactly the same letters, like "listen" and "silent".

One neat way: sort the letters of both words. Anagrams look the same after sorting.
- [[word.toCharArray()]] turns a String into an array of letters
- [[Arrays.sort(letters)]] sorts that array
- [[Arrays.equals(a, b)]] compares two arrays by their contents. [[a == b]] would not`,
  e: "import java.util.Arrays;\n\n" + M(R`char[] letters = "castle".toCharArray();
Arrays.sort(letters);
System.out.println(new String(letters));

int[] a = {1, 2};
int[] b = {1, 2};
System.out.println(a == b);
System.out.println(Arrays.equals(a, b));`),
  q: [["Why does a == b give false for two arrays with the same numbers?", "They are two different objects", ["Arrays cannot be compared", "The numbers are in a different order"], "== asks if it is the same object. Arrays.equals looks inside."],
    ["What does Arrays.sort(letters) return?", "Nothing, it changes the array", ["A new sorted array", "A String"], "It is void: the array itself gets sorted."]],
  k: { d: "Write a static method [[isAnagram(String a, String b)]] that returns [[true]] if the two words are anagrams.",
    s: "import java.util.Arrays;\n\n" + S("// write isAnagram here", R`System.out.println(isAnagram("listen", "silent"));
System.out.println(isAnagram("hello", "world"));`),
    a: "import java.util.Arrays;\n\n" + S(R`static boolean isAnagram(String a, String b) {
    char[] first = a.toCharArray();
    char[] second = b.toCharArray();
    Arrays.sort(first);
    Arrays.sort(second);
    return Arrays.equals(first, second);
}`, R`System.out.println(isAnagram("listen", "silent"));
System.out.println(isAnagram("hello", "world"));`), t: [],
    probe: R`t("listen and silent are anagrams", LearnerMain.isAnagram("listen", "silent"));
t("hello and world are not", !LearnerMain.isAnagram("hello", "world"));
t("The number of each letter matters: aab and abb", !LearnerMain.isAnagram("aab", "abb"));
t("Different lengths are not anagrams", !LearnerMain.isAnagram("abc", "abcc"));`,
    h: "Turn both words into char arrays, sort both, then return Arrays.equals(...)." } });

L({ id: "cp-inplace", title: "Change an array in place", read: ["arrays", "methods"], x: `
**In place** means changing the array you got, without making a second one. It works because the method receives the same array, not a copy, so the change is visible outside too.

To swap two values you need a helper variable:
- [[int temp = a[i];]]
- [[a[i] = a[j];]]
- [[a[j] = temp;]]

To reverse, swap the first with the last, the second with the one before last, and stop in the **middle**. If you go all the way, everything swaps back.

To move the zeros to the end, keep a position for the next number that is not zero.`,
  e: "import java.util.Arrays;\n\n" + S(R`static void doubleAll(int[] a) {
    for (int i = 0; i < a.length; i++) {
        a[i] = a[i] * 2;
    }
}`, R`int[] nums = {1, 5, 10};
doubleAll(nums);
System.out.println(Arrays.toString(nums));`),
  q: [["Why can doubleAll be void and still work?", "It changes the same array main has", ["Java returns arrays by itself", "It makes a copy"], "Arrays are objects, so the method gets a reference to the same one."],
    ["In reversing, which position swaps with i?", "a.length - 1 - i", ["a.length - i", "i + 1"], "For i = 0 that is the last position, length - 1."]],
  k: { d: "Write two static void methods: [[reverse(int[] a)]] turns the array around, and [[moveZeros(int[] a)]] moves all zeros to the end and keeps the other numbers in order. Change the array in place, without a second array.",
    s: "import java.util.Arrays;\n\n" + S("// write reverse and moveZeros here", R`int[] nums = {1, 2, 3, 4};
reverse(nums);
System.out.println(Arrays.toString(nums));

int[] mixed = {0, 1, 0, 3, 12};
moveZeros(mixed);
System.out.println(Arrays.toString(mixed));`),
    a: "import java.util.Arrays;\n\n" + S(R`static void reverse(int[] a) {
    for (int i = 0; i < a.length / 2; i++) {
        int temp = a[i];
        a[i] = a[a.length - 1 - i];
        a[a.length - 1 - i] = temp;
    }
}

static void moveZeros(int[] a) {
    int place = 0;
    for (int i = 0; i < a.length; i++) {
        if (a[i] != 0) {
            int temp = a[place];
            a[place] = a[i];
            a[i] = temp;
            place++;
        }
    }
}`, R`int[] nums = {1, 2, 3, 4};
reverse(nums);
System.out.println(Arrays.toString(nums));

int[] mixed = {0, 1, 0, 3, 12};
moveZeros(mixed);
System.out.println(Arrays.toString(mixed));`), t: [],
    probe: R`int[] a = {1, 2, 3, 4}; LearnerMain.reverse(a);
t("reverse: 1 2 3 4 becomes 4 3 2 1", java.util.Arrays.equals(a, new int[]{4, 3, 2, 1}));
int[] b = {5, 6, 7}; LearnerMain.reverse(b);
t("reverse works with an odd length", java.util.Arrays.equals(b, new int[]{7, 6, 5}));
int[] c = {0, 1, 0, 3, 12}; LearnerMain.moveZeros(c);
t("moveZeros: 0 1 0 3 12 becomes 1 3 12 0 0", java.util.Arrays.equals(c, new int[]{1, 3, 12, 0, 0}));
int[] d = {4, 2}; LearnerMain.moveZeros(d);
t("moveZeros leaves an array without zeros alone", java.util.Arrays.equals(d, new int[]{4, 2}));
int[] e = {}; LearnerMain.reverse(e); LearnerMain.moveZeros(e);
t("Both work with an empty array", e.length == 0);`,
    h: "reverse: loop while i < a.length / 2. moveZeros: when a[i] is not 0, swap it with a[place] and then do place++." } });

L({ id: "cp-text", title: "Vowels and palindromes", read: ["methods", "strings"], x: `
Two classic String methods. Both walk over the letters with [[charAt(i)]].

Make capital letters stop mattering first: [[text = text.toLowerCase();]]

A **palindrome** reads the same in both directions. Compare the first letter with the last, the second with the one before last, and so on. One difference is enough to return [[false]]. Return [[true]] only **after** the loop.`,
  e: S(R`static boolean hasDouble(String s) {
    for (int i = 0; i < s.length() - 1; i++) {
        if (s.charAt(i) == s.charAt(i + 1)) {
            return true;
        }
    }
    return false;
}`, R`System.out.println(hasDouble("goblin"));
System.out.println(hasDouble("inventorry"));`),
  q: [["Where does return true go in isPalindrome?", "After the loop", ["Inside the loop, in an else", "Before the loop"], "You only know it is a palindrome after checking every pair."],
    ["How do you remove the spaces from a text?", "text.replace(\" \", \"\")", ["text.trim()", "text - \" \""], "trim only removes spaces at the two ends."]],
  k: { d: "Write two static methods: [[countVowels(String text)]] returns how many letters are a, e, i, o or u, and [[isPalindrome(String text)]] returns true or false. Both ignore capital letters, and isPalindrome also ignores spaces.",
    s: S("// write countVowels and isPalindrome here", R`System.out.println(countVowels("Education"));
System.out.println(isPalindrome("nurses run"));`),
    a: S(R`static int countVowels(String text) {
    text = text.toLowerCase();
    int count = 0;
    for (int i = 0; i < text.length(); i++) {
        char c = text.charAt(i);
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {
            count++;
        }
    }
    return count;
}

static boolean isPalindrome(String text) {
    text = text.toLowerCase().replace(" ", "");
    for (int i = 0; i < text.length() / 2; i++) {
        if (text.charAt(i) != text.charAt(text.length() - 1 - i)) {
            return false;
        }
    }
    return true;
}`, R`System.out.println(countVowels("Education"));
System.out.println(isPalindrome("nurses run"));`), t: [],
    probe: R`t("Education has 5 vowels", LearnerMain.countVowels("Education") == 5);
t("AEIOU has 5 vowels", LearnerMain.countVowels("AEIOU") == 5);
t("rhythm has none", LearnerMain.countVowels("rhythm") == 0);
t("nurses run is a palindrome", LearnerMain.isPalindrome("nurses run"));
t("Level is a palindrome", LearnerMain.isPalindrome("Level"));
t("java is not a palindrome", !LearnerMain.isPalindrome("java"));`,
    h: "The letter across from i is text.charAt(text.length() - 1 - i)." } });

L({ id: "cp-bank", title: "Bank account", read: ["classes", "constructors"], x: `
A class has three parts:
- **fields**: what the object knows
- a **constructor**: runs when you write [[new]], and fills the fields. It has the same name as the class and no return type
- **methods**: what the object can do

[[this.name = name]] means: put the value I received into **this object's** field.

A constructor does not need a parameter for every field. A new account can simply start at 0.`,
  e: C(R`class Student {
    String name;
    int age;

    public Student(String name, int age) {
        this.name = name;
        this.age = age;
    }

    public void sayHello() {
        System.out.println("Hi, I am " + this.name + " and I am " + this.age);
    }
}`, R`Student first = new Student("Noa", 13);
Student second = new Student("Dan", 14);
first.sayHello();
second.sayHello();`),
  q: [["What is the return type of a constructor?", "It has none, not even void", ["void", "The class name, written twice"], "If you write void, Java treats it as a normal method."],
    ["withdraw gets more than the balance. What should happen to the balance?", "Nothing", ["It becomes negative", "It becomes 0"], "Check first, and only then change the field."]],
  k: { d: "Write [[BankAccount]] with a String [[accountName]] and a double [[balance]]. The constructor gets only the name, and the balance starts at 0. Add [[deposit(double amount)]], [[withdraw(double amount)]], which prints [[Not enough money]] and changes nothing if the balance is too small, and [[printStatus()]], which prints like [[Dana: 80.0]].",
    s: C("// write the BankAccount class here", R`BankAccount account = new BankAccount("Dana");
account.deposit(100);
account.withdraw(500);
account.withdraw(20);
account.printStatus();`),
    a: C(R`class BankAccount {
    String accountName;
    double balance;

    public BankAccount(String accountName) {
        this.accountName = accountName;
        this.balance = 0;
    }

    public void deposit(double amount) {
        this.balance += amount;
    }

    public void withdraw(double amount) {
        if (this.balance >= amount) {
            this.balance -= amount;
        } else {
            System.out.println("Not enough money");
        }
    }

    public void printStatus() {
        System.out.println(this.accountName + ": " + this.balance);
    }
}`, R`BankAccount account = new BankAccount("Dana");
account.deposit(100);
account.withdraw(500);
account.withdraw(20);
account.printStatus();`), t: [],
    probe: R`BankAccount a = new BankAccount("Test");
t("A new account starts at 0", a.balance == 0 && "Test".equals(a.accountName));
a.deposit(100);
t("deposit adds money", a.balance == 100);
String s = cap(() -> a.withdraw(500));
t("Taking too much prints Not enough money", s.contains("Not enough money"));
t("Taking too much changes nothing", a.balance == 100);
String quiet = cap(() -> a.withdraw(100));
t("You can take out everything", a.balance == 0 && quiet.isBlank());
t("printStatus shows the name and balance", cap(() -> a.printStatus()).trim().equals("Test: 0.0"));`,
    h: "withdraw: if (this.balance >= amount) subtract, else print the message." } });

L({ id: "cp-warrior", title: "Warrior fight", read: ["constructors", "while"], x: `
This is how fights work in many simple games.

A method can receive **another object of the same class**. In [[attack(Warrior enemy)]]:
- [[this]] is the one who attacks
- [[enemy]] is the one who gets hit

So [[enemy.health -= this.attackPower;]] hurts the other warrior.

The fight runs while **both** are alive. The second warrior strikes back only if still alive.`,
  e: C(R`class Robot {
    String name;
    int battery;

    public Robot(String name, int battery) {
        this.name = name;
        this.battery = battery;
    }

    public void giveTo(Robot other) {
        this.battery -= 10;
        other.battery += 10;
    }
}`, R`Robot a = new Robot("Bip", 50);
Robot b = new Robot("Bop", 5);
a.giveTo(b);
System.out.println(a.name + " " + a.battery);
System.out.println(b.name + " " + b.battery);`),
  q: [["In arthur.attack(goliath), who is this?", "arthur", ["goliath", "The main method"], "this is the object before the dot."],
    ["Which condition keeps the fight going?", "a.isAlive() && b.isAlive()", ["a.isAlive() || b.isAlive()", "!a.isAlive()"], "The fight must stop as soon as one of them is down."]],
  k: { d: "Write [[Warrior]] with [[name]], [[health]] and [[attackPower]], a constructor that gets all three, [[isAlive()]], which is true while health is above 0, and [[attack(Warrior enemy)]]. The attack lowers the enemy's health and prints a line like [[Arthur hits Goliath, 130 left]]. Then write the fight in main: the first one strikes first, and at the end print [[Winner: ]] and the name.",
    s: C("// write the Warrior class here", R`Warrior a = new Warrior("Arthur", 100, 20);
Warrior b = new Warrior("Goliath", 150, 15);
// write the fight here`),
    a: C(R`class Warrior {
    String name;
    int health;
    int attackPower;

    public Warrior(String name, int health, int attackPower) {
        this.name = name;
        this.health = health;
        this.attackPower = attackPower;
    }

    public boolean isAlive() {
        return this.health > 0;
    }

    public void attack(Warrior enemy) {
        enemy.health -= this.attackPower;
        System.out.println(this.name + " hits " + enemy.name + ", " + enemy.health + " left");
    }
}`, R`Warrior a = new Warrior("Arthur", 100, 20);
Warrior b = new Warrior("Goliath", 150, 15);
while (a.isAlive() && b.isAlive()) {
    a.attack(b);
    if (b.isAlive()) {
        b.attack(a);
    }
}
if (a.isAlive()) {
    System.out.println("Winner: " + a.name);
} else {
    System.out.println("Winner: " + b.name);
}`), t: [],
    probe: R`Warrior a = new Warrior("A", 30, 20), b = new Warrior("B", 25, 10);
String s = cap(() -> a.attack(b));
t("attack lowers the enemy's health", b.health == 5);
t("attack does not hurt the attacker", a.health == 30);
t("attack prints both names and what is left", s.contains("A") && s.contains("B") && s.contains("5"));
t("isAlive is true above 0", b.isAlive());
cap(() -> a.attack(b));
t("isAlive is false at 0 or below", !b.isAlive());
String[] fight = cap(() -> LearnerMain.main(new String[0])).trim().split("\\R");
t("The fight ends with Winner: Goliath", fight[fight.length - 1].trim().equals("Winner: Goliath"));
t("Nobody strikes after losing (14 hits)", fight.length == 15);`,
    h: "Arthur needs 8 hits and Goliath needs 7. Put if (b.isAlive()) before b strikes back." } });

L({ id: "cp-playlist", title: "Playlist", read: ["arrays", "constructors"], x: `
[[Playlist]] manages an array of [[Song]] objects.

The array has a fixed size, but it is not always full. So keep a counter, [[currentSize]]:
- it says how many songs there really are
- it is also the **position of the next free place**
- every loop goes up to [[currentSize]], not up to [[songs.length]]. The places after it are [[null]]

To remove a song without leaving a hole, copy the **last** song into its place and make [[currentSize]] smaller by 1.

Compare Strings with [[equals]], never with [[==]].`,
  e: C(R`class Song {
    String title;
    String artist;
    int lengthInSeconds;

    public Song(String title, String artist, int lengthInSeconds) {
        this.title = title;
        this.artist = artist;
        this.lengthInSeconds = lengthInSeconds;
    }
}`, R`Song[] songs = new Song[3];
int currentSize = 0;
songs[currentSize] = new Song("Snow", "Ada", 200);
currentSize++;
songs[currentSize] = new Song("Trail", "Max", 180);
currentSize++;
for (int i = 0; i < currentSize; i++) {
    System.out.println(songs[i].title + " by " + songs[i].artist);
}
System.out.println(songs[2]);`),
  q: [["songs has 10 places and 3 songs. What happens if you loop to songs.length and read songs[i].title?", "NullPointerException", ["It prints 7 empty lines", "It does not compile"], "Place 3 holds null, and null has no title."],
    ["When is the playlist full?", "currentSize == songs.length", ["currentSize == 0", "songs == null"], "There is no free place left."]],
  k: { d: "[[Song]] is ready. Write [[Playlist]] with a constructor that gets [[maxCapacity]], and: [[boolean addSong(Song newSong)]] (false when full), [[int getTotalTimeInMinutes()]] (whole minutes), [[int countSongsByArtist(String artistName)]], and [[boolean removeSong(String title)]] (false if it is not there). Name the fields [[songs]] and [[currentSize]].",
    s: C(R`class Song {
    String title;
    String artist;
    int lengthInSeconds;

    public Song(String title, String artist, int lengthInSeconds) {
        this.title = title;
        this.artist = artist;
        this.lengthInSeconds = lengthInSeconds;
    }
}

// write the Playlist class here`, R`Playlist list = new Playlist(3);
System.out.println(list.addSong(new Song("Snow", "Ada", 200)));
System.out.println(list.addSong(new Song("Trail", "Max", 180)));
System.out.println(list.getTotalTimeInMinutes());
System.out.println(list.countSongsByArtist("Ada"));
System.out.println(list.removeSong("Snow"));`),
    a: C(R`class Song {
    String title;
    String artist;
    int lengthInSeconds;

    public Song(String title, String artist, int lengthInSeconds) {
        this.title = title;
        this.artist = artist;
        this.lengthInSeconds = lengthInSeconds;
    }
}

class Playlist {
    Song[] songs;
    int currentSize;

    public Playlist(int maxCapacity) {
        this.songs = new Song[maxCapacity];
        this.currentSize = 0;
    }

    public boolean addSong(Song newSong) {
        if (this.currentSize == this.songs.length) {
            return false;
        }
        this.songs[this.currentSize] = newSong;
        this.currentSize++;
        return true;
    }

    public int getTotalTimeInMinutes() {
        int seconds = 0;
        for (int i = 0; i < this.currentSize; i++) {
            seconds += this.songs[i].lengthInSeconds;
        }
        return seconds / 60;
    }

    public int countSongsByArtist(String artistName) {
        int count = 0;
        for (int i = 0; i < this.currentSize; i++) {
            if (this.songs[i].artist.equals(artistName)) {
                count++;
            }
        }
        return count;
    }

    public boolean removeSong(String title) {
        for (int i = 0; i < this.currentSize; i++) {
            if (this.songs[i].title.equals(title)) {
                this.songs[i] = this.songs[this.currentSize - 1];
                this.songs[this.currentSize - 1] = null;
                this.currentSize--;
                return true;
            }
        }
        return false;
    }
}`, R`Playlist list = new Playlist(3);
System.out.println(list.addSong(new Song("Snow", "Ada", 200)));
System.out.println(list.addSong(new Song("Trail", "Max", 180)));
System.out.println(list.getTotalTimeInMinutes());
System.out.println(list.countSongsByArtist("Ada"));
System.out.println(list.removeSong("Snow"));`), t: [],
    probe: R`Playlist p = new Playlist(3);
t("A new playlist is empty", p.currentSize == 0 && p.getTotalTimeInMinutes() == 0);
boolean ok = p.addSong(new Song("One", new String("Ada"), 100)) && p.addSong(new Song("Two", "Max", 50)) && p.addSong(new Song("Three", new String("Ada"), 45));
t("addSong returns true while there is room", ok && p.currentSize == 3);
t("addSong returns false when it is full", !p.addSong(new Song("Four", "Eli", 60)) && p.currentSize == 3);
t("The total of 195 seconds is 3 minutes", p.getTotalTimeInMinutes() == 3);
t("countSongsByArtist finds both songs", p.countSongsByArtist("Ada") == 2 && p.countSongsByArtist("Nobody") == 0);
t("removeSong returns false for an unknown title", !p.removeSong("Nine") && p.currentSize == 3);
t("removeSong removes the song and returns true", p.removeSong(new String("One")) && p.currentSize == 2 && p.countSongsByArtist("Ada") == 1);
t("The other songs are still there, with no hole", p.songs[0] != null && p.songs[1] != null && p.countSongsByArtist("Max") == 1);
t("There is room again after removing", p.addSong(new Song("Five", "Eli", 60)));
t("You can remove the last song", p.removeSong("Five") && p.currentSize == 2);`,
    h: "removeSong: loop to find the title. When found: songs[i] = songs[currentSize - 1]; then currentSize--; and return true." } });

L({ id: "cp-shared", title: "Objects that share an object", read: ["classes"], x: `
A field can hold another object. Here every [[Song]] has an [[Artist]], and you reach inside with two dots: [[song.artist.name]].

The field does not hold the artist itself. It holds a **reference**, like an address. Give the same artist to two songs and both hold the **same address**:
- [[Song s1 = new Song("Creep", a1);]]
- [[Song s2 = new Song("Karma Police", a1);]]

There are two songs but only **one** artist. So [[s1.artist.name = "The Smile";]] changes what [[s2.artist.name]] shows too.

Compare that with [[s1.artist = new Artist("Tuna");]]. This does not touch the old artist. It gives s1 a new address, and s2 stays as it was.

In short: **changing the object** is seen by everyone who holds it. **Replacing the reference** affects only that one field.`,
  e: C(R`class Artist {
    String name;

    public Artist(String name) {
        this.name = name;
    }
}

class Song {
    String title;
    Artist artist;

    public Song(String title, Artist artist) {
        this.title = title;
        this.artist = artist;
    }
}`, R`Artist a1 = new Artist("Radiohead");
Song s1 = new Song("Creep", a1);
Song s2 = new Song("Karma Police", a1);

s1.artist.name = "The Smile";
System.out.println(s2.artist.name);

s1.artist = new Artist("Tuna");
System.out.println(s1.artist.name);
System.out.println(s2.artist.name);`),
  q: [["s1 and s2 were made with the same a1. You run s1.artist.name = \"X\". What is s2.artist.name?", "X", ["The old name", "null"], "Both songs point to one and the same artist."],
    ["Then you run s1.artist = new Artist(\"Y\"). What is s2.artist.name now?", "X", ["Y", "null"], "Only s1 got a new address. s2 still points to the first artist."],
    ["How many Artist objects exist if new Artist(...) ran once and three songs use it?", "1", ["3", "4"], "Only new creates objects. The songs share it."]],
  k: { d: "Give [[Artist]] a second field, [[country]], set by the constructor [[Artist(String name, String country)]]. In [[Song]], write [[boolean isFromCountry(String country)]] and [[void moveArtist(String newCountry)]], which changes the country of the song's artist for every song that shares the artist.",
    s: C(R`class Artist {
    String name;

    public Artist(String name) {
        this.name = name;
    }
}

class Song {
    String title;
    Artist artist;

    public Song(String title, Artist artist) {
        this.title = title;
        this.artist = artist;
    }

    // write isFromCountry and moveArtist here
}`, R`Artist tuna = new Artist("Tuna", "Israel");
Song s1 = new Song("First", tuna);
Song s2 = new Song("Second", tuna);
System.out.println(s1.isFromCountry("Israel"));
s1.moveArtist("UK");
System.out.println(s2.isFromCountry("UK"));`),
    a: C(R`class Artist {
    String name;
    String country;

    public Artist(String name, String country) {
        this.name = name;
        this.country = country;
    }
}

class Song {
    String title;
    Artist artist;

    public Song(String title, Artist artist) {
        this.title = title;
        this.artist = artist;
    }

    public boolean isFromCountry(String country) {
        return this.artist.country.equals(country);
    }

    public void moveArtist(String newCountry) {
        this.artist.country = newCountry;
    }
}`, R`Artist tuna = new Artist("Tuna", "Israel");
Song s1 = new Song("First", tuna);
Song s2 = new Song("Second", tuna);
System.out.println(s1.isFromCountry("Israel"));
s1.moveArtist("UK");
System.out.println(s2.isFromCountry("UK"));`), t: [],
    probe: R`Artist a = new Artist("Tuna", new String("Israel"));
Song s1 = new Song("One", a), s2 = new Song("Two", a), s3 = new Song("Three", new Artist("Tuna", "Israel"));
t("The artist remembers name and country", "Tuna".equals(a.name) && "Israel".equals(a.country));
t("isFromCountry is true for the right country", s1.isFromCountry("Israel"));
t("isFromCountry is false for another country", !s1.isFromCountry("UK"));
s1.moveArtist("UK");
t("moveArtist changes the song's artist", s1.isFromCountry("UK"));
t("A song that shares the artist changes too", s2.isFromCountry("UK"));
t("A song with its own artist does not change", s3.isFromCountry("Israel"));`,
    h: "Go through the artist: this.artist.country. In moveArtist change that field, do not create a new Artist." } });

L({ id: "cp-copy", title: "Copy constructor and isEqual", read: ["constructors"], x: `
[[Song b = a;]] does **not** copy the song. Both names now point to the same one. To get a real second object, you need [[new]].

A **copy constructor** receives an object of its own class and copies the fields: [[public Song(Song other)]]. A class can have several constructors as long as their parameters differ.

But there is a trap when a field is itself an object:
- [[this.artist = other.artist;]] copies only the address. The two songs still **share** the artist. This is a shallow copy
- [[this.artist = new Artist(other.artist);]] makes a separate artist too. This is a deep copy

**isEqual** answers a different question: do two objects hold the same values? Check [[null]] first, then compare every field:
- numbers with [[==]]
- Strings with [[equals]]
- your own objects with their own [[isEqual]]

If you wrote [[this.artist == other.artist]], two artists with identical details would count as different, because [[==]] compares addresses.`,
  e: C(R`class Point {
    int x;
    int y;

    public Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    // copy constructor
    public Point(Point other) {
        this.x = other.x;
        this.y = other.y;
    }

    public boolean isEqual(Point other) {
        if (other == null) {
            return false;
        }
        return this.x == other.x && this.y == other.y;
    }
}`, R`Point a = new Point(1, 2);
Point same = a;
Point copy = new Point(a);
System.out.println(a == same);
System.out.println(a == copy);
System.out.println(a.isEqual(copy));

a.x = 99;
System.out.println(same.x);
System.out.println(copy.x);`),
  q: [["What does Song b = a; create?", "A second name for the same object", ["A new copy", "An empty song"], "No new, no new object."],
    ["Why check other == null first in isEqual?", "Reading other.title would crash if other is null", ["Java requires it", "To make it faster"], "null has no fields, so you would get a NullPointerException."],
    ["The copy constructor says this.artist = other.artist. What do the two songs share?", "The artist object", ["Nothing", "The title only"], "The address was copied, not the artist."]],
  k: { d: "Write a copy constructor and [[isEqual]] for both [[Artist]] and [[Song]]. Copying a song must create a **separate** artist, so changing the copy's artist never changes the original. isEqual returns false for [[null]].",
    s: C(R`class Artist {
    String name;
    String country;

    public Artist(String name, String country) {
        this.name = name;
        this.country = country;
    }

    // copy constructor and isEqual
}

class Song {
    String title;
    Artist artist;
    int duration;

    public Song(String title, Artist artist, int duration) {
        this.title = title;
        this.artist = artist;
        this.duration = duration;
    }

    // copy constructor and isEqual
}`, R`Song original = new Song("Yellow", new Artist("Coldplay", "UK"), 266);
Song copy = new Song(original);
System.out.println(original.isEqual(copy));
copy.artist.name = "Someone else";
System.out.println(original.artist.name);
System.out.println(original.isEqual(copy));`),
    a: C(R`class Artist {
    String name;
    String country;

    public Artist(String name, String country) {
        this.name = name;
        this.country = country;
    }

    public Artist(Artist other) {
        this.name = other.name;
        this.country = other.country;
    }

    public boolean isEqual(Artist other) {
        if (other == null) {
            return false;
        }
        return this.name.equals(other.name) && this.country.equals(other.country);
    }
}

class Song {
    String title;
    Artist artist;
    int duration;

    public Song(String title, Artist artist, int duration) {
        this.title = title;
        this.artist = artist;
        this.duration = duration;
    }

    public Song(Song other) {
        this.title = other.title;
        this.artist = new Artist(other.artist);
        this.duration = other.duration;
    }

    public boolean isEqual(Song other) {
        if (other == null) {
            return false;
        }
        return this.title.equals(other.title)
                && this.artist.isEqual(other.artist)
                && this.duration == other.duration;
    }
}`, R`Song original = new Song("Yellow", new Artist("Coldplay", "UK"), 266);
Song copy = new Song(original);
System.out.println(original.isEqual(copy));
copy.artist.name = "Someone else";
System.out.println(original.artist.name);
System.out.println(original.isEqual(copy));`), t: [],
    probe: R`Artist a = new Artist("Coldplay", "UK"), twin = new Artist(new String("Coldplay"), new String("UK"));
t("Artist isEqual compares the values", a.isEqual(twin) && !a.isEqual(new Artist("Coldplay", "Israel")) && !a.isEqual(new Artist("Tuna", "UK")));
Artist a2 = new Artist(a);
t("Copying an artist gives a new, equal one", a2 != a && a.isEqual(a2));
Song s = new Song("Yellow", a, 266), s2 = new Song(s);
t("Copying a song gives a new song with the same values", s2 != s && "Yellow".equals(s2.title) && s2.duration == 266 && s2.artist != null && "Coldplay".equals(s2.artist.name));
t("The copy has its own artist", s2.artist != s.artist);
t("Song isEqual works with separate artists", s.isEqual(new Song(new String("Yellow"), twin, 266)));
t("Song isEqual notices every difference", !s.isEqual(new Song("Red", a, 266)) && !s.isEqual(new Song("Yellow", a, 1)) && !s.isEqual(new Song("Yellow", new Artist("Tuna", "UK"), 266)));
t("isEqual returns false for null", !s.isEqual(null) && !a.isEqual(null));`,
    h: "In Song's copy constructor write this.artist = new Artist(other.artist); and in isEqual use this.artist.isEqual(other.artist)." } });

L({ id: "cp-stats", title: "Playlist statistics", read: ["static"], x: `
The last class exercise joins everything: an array of objects, and an object inside each one.

These methods are [[static]] and sit in Main, because they do not belong to one song. They receive the whole array: [[countSongsByArtist(Song[] playlist, Artist target)]].

For each song, ask the song or its artist a question, and count or add. This **for-each** loop is enough: [[for (Song s : playlist)]].`,
  e: C(R`class Item {
    String type;
    int power;

    public Item(String type, int power) {
        this.type = type;
        this.power = power;
    }
}`, R`Item[] bag = {new Item("Potion", 25), new Item("Sword", 40), new Item("Potion", 10)};
int healing = 0;
for (Item item : bag) {
    if (item.type.equals("Potion")) {
        healing += item.power;
    }
}
System.out.println("Healing: " + healing);`),
  q: [["Why are these methods static?", "They work on a whole array, not on one song", ["Arrays need static", "To make them faster"], "There is no single song to put before the dot."],
    ["Why use isEqual and not == to find the artist?", "Two artists with the same details may be different objects", ["== does not compile for objects", "isEqual is shorter"], "== only finds the very same object."]],
  k: { d: "[[Artist]] and [[Song]] are ready. In Main, write [[static int countSongsByArtist(Song[] playlist, Artist target)]], using isEqual, and [[static int totalDurationByCountry(Song[] playlist, String country)]], which adds the seconds of all songs whose artist is from that country.",
    s: "", a: "", t: [],
    probe: R`Artist c = new Artist("Coldplay", "UK"), u = new Artist("Tuna", "Israel");
Song[] list = {new Song("A", c, 100), new Song("B", u, 50), new Song("C", new Artist(new String("Coldplay"), new String("UK")), 30), new Song("D", new Artist("Adele", new String("UK")), 7)};
t("countSongsByArtist counts equal artists, not only the same object", LearnerMain.countSongsByArtist(list, c) == 2);
t("countSongsByArtist gives 0 for an unknown artist", LearnerMain.countSongsByArtist(list, new Artist("Nobody", "UK")) == 0);
t("totalDurationByCountry adds all UK songs", LearnerMain.totalDurationByCountry(list, new String("UK")) == 137);
t("totalDurationByCountry gives 0 for another country", LearnerMain.totalDurationByCountry(list, "France") == 0);
t("Both work with an empty playlist", LearnerMain.countSongsByArtist(new Song[0], c) == 0 && LearnerMain.totalDurationByCountry(new Song[0], "UK") == 0);`,
    h: "Start with int count = 0; loop over the playlist, and check song.artist.isEqual(target). The country is song.artist.country." } });
{
  const k = COURSE[COURSE.length - 1].lessons.at(-1).k;
  const ready = R`class Artist {
    String name;
    String country;

    public Artist(String name, String country) {
        this.name = name;
        this.country = country;
    }

    public boolean isEqual(Artist other) {
        return other != null && this.name.equals(other.name) && this.country.equals(other.country);
    }
}

class Song {
    String title;
    Artist artist;
    int duration;

    public Song(String title, Artist artist, int duration) {
        this.title = title;
        this.artist = artist;
        this.duration = duration;
    }
}

`, main = R`Artist coldplay = new Artist("Coldplay", "UK");
Artist tuna = new Artist("Tuna", "Israel");
Song[] playlist = {
    new Song("Yellow", coldplay, 266),
    new Song("Clocks", coldplay, 307),
    new Song("First", tuna, 200),
    new Song("Second", tuna, 180)
};
System.out.println(countSongsByArtist(playlist, coldplay));
System.out.println(totalDurationByCountry(playlist, "Israel"));`;
  k.s = ready + S("// write the two methods here", main);
  k.a = ready + S(R`static int countSongsByArtist(Song[] playlist, Artist target) {
    int count = 0;
    for (Song song : playlist) {
        if (song.artist.isEqual(target)) {
            count++;
        }
    }
    return count;
}

static int totalDurationByCountry(Song[] playlist, String country) {
    int total = 0;
    for (Song song : playlist) {
        if (song.artist.country.equals(country)) {
            total += song.duration;
        }
    }
    return total;
}`, main);
}
}

// ---------- "In Python" comparisons ----------
// PY[lesson] = [python, java, what to watch out for]. Both snippets print the same thing.
// In the Java text, a line with only --- separates methods and classes from the lines that go in main.
const PY = globalThis.PY = {};
const py = (id, p, j, n) => { PY[id] = [p.trim(), j.trim(), n]; };

py("hello", R`
# a comment
print("Hello")
print("Hi", end="")
print(" there")`, R`
// a comment
System.out.println("Hello");
System.out.print("Hi");
System.out.println(" there");`,
"Python uses line ends and indentation to understand your code. Java uses [[;]] and [[{ }]]. Indentation in Java is only for people, but keep doing it.");

py("variables", R`
coins = 10
coins = 20
name = "Dana"
ready = True
print(name + " has " + str(coins))`, R`
int coins = 10;
coins = 20;
String name = "Dana";
boolean ready = true;
System.out.println(name + " has " + coins);`,
"In Python a variable can switch from a number to text. In Java its type is fixed, so [[coins = \"many\";]] does not compile. You also do not need [[str()]]: joining with [[+]] turns the number into text for you.");

py("math", R`
print(7 // 2)
print(7 / 2)
print(7 % 2)
x = 5
x += 1
print(x)`, R`
System.out.println(7 / 2);
System.out.println(7 / 2.0);
System.out.println(7 % 2);
int x = 5;
x++;
System.out.println(x);`,
"With two ints, Java's [[/]] acts like Python's [[//]]. There is no [[**]], so use [[Math.pow(2, 3)]], which gives the double 8.0. Negative numbers differ too: [[-7 / 2]] is -3 in Java, but [[-7 // 2]] is -4 in Python.");

py("strings", R`
s = "castle"
print(len(s))
print(s[0])
print(s[1:4])
print(s[-1])
print(s.upper())
print("as" in s)
print(s == "castle")`, R`
String s = "castle";
System.out.println(s.length());
System.out.println(s.charAt(0));
System.out.println(s.substring(1, 4));
System.out.println(s.charAt(s.length() - 1));
System.out.println(s.toUpperCase());
System.out.println(s.contains("as"));
System.out.println(s.equals("castle"));`,
"The habit to break is [[==]] on text. It is right in Python, but in Java you need [[equals]]. Java also has no negative positions, so the last letter is at [[length() - 1]].");

py("input", R`
age = int(input())
name = input()
print(name, age + 1)`, R`
Scanner in = new Scanner(System.in);
int age = in.nextInt();
in.nextLine();
String name = in.nextLine();
System.out.println(name + " " + (age + 1));`,
"Python's [[input()]] always takes a whole line and gives you text. [[nextInt()]] gives you a ready int but takes only the number, which is why the extra [[nextLine()]] is needed here.");

py("if", R`
score = 70
if score >= 90:
    print("Great")
elif score >= 55:
    print("Pass")
else:
    print("Fail")
print("ok" if score > 50 else "no")`, R`
int score = 70;
if (score >= 90) {
    System.out.println("Great");
} else if (score >= 55) {
    System.out.println("Pass");
} else {
    System.out.println("Fail");
}
System.out.println(score > 50 ? "ok" : "no");`,
"[[elif]] becomes [[else if]], and the condition must be in brackets. The short form changes order: Java puts the condition first.");

py("logic", R`
x = 7
print(x > 5 and x < 9)
print(x > 9 or x == 7)
print(not x > 5)
print(1 <= x <= 10)`, R`
int x = 7;
System.out.println(x > 5 && x < 9);
System.out.println(x > 9 || x == 7);
System.out.println(!(x > 5));
System.out.println(1 <= x && x <= 10);`,
"In Python [[if x:]] works for numbers and text. Java accepts only a real true or false, so write [[if (x != 0)]]. Java also prints [[true]] and [[false]] with small letters.");

py("switch", R`
day = 6
match day:
    case 6 | 7:
        kind = "weekend"
    case _:
        kind = "school"
print(kind)`, R`
int day = 6;
String kind = switch (day) {
    case 6, 7 -> "weekend";
    default -> "school";
};
System.out.println(kind);`,
"If you never used [[match]] in Python, think of a long if and elif chain about one variable. A Java switch can hand back a value, so it ends with [[};]] here.");

py("while", R`
n = 3
while n > 0:
    print(n)
    n -= 1

while True:
    n += 1
    if n >= 2:
        break
print(n)`, R`
int n = 3;
while (n > 0) {
    System.out.println(n);
    n--;
}

do {
    n++;
} while (n < 2);
System.out.println(n);`,
"[[while]] works the same. [[do while]] does not exist in Python, where you use [[while True]] with a break at the end.");

py("for", R`
for i in range(5):
    print(i)
for i in range(10, 0, -3):
    print(i)`, R`
for (int i = 0; i < 5; i++) {
    System.out.println(i);
}
for (int i = 10; i > 0; i -= 3) {
    System.out.println(i);
}`,
"It is [[range(start, stop, step)]] written out in three parts. With [[<]], the stop number is not included, just like in range.");

py("nested", R`
for r in range(2):
    for c in range(4):
        if c == 3:
            break
        print("*", end="")
    print()`, R`
for (int r = 0; r < 2; r++) {
    for (int c = 0; c < 4; c++) {
        if (c == 3) break;
        System.out.print("*");
    }
    System.out.println();
}`,
"[[break]] and [[continue]] are the same in both languages. An empty [[println()]] is Python's empty [[print()]].");

py("methods", R`
def add(a, b):
    return a + b

def greet(name):
    print("Hi " + name)

greet("Noa")
print(add(2, 3))`, R`
static int add(int a, int b) {
    return a + b;
}

static void greet(String name) {
    System.out.println("Hi " + name);
}
---
greet("Noa");
System.out.println(add(2, 3));`,
"[[def]] turns into the type of the answer: [[int]], [[String]], or [[void]] for nothing. Every parameter needs a type too. Java has no default values like [[def add(a, b=0)]].");

py("scope", R`
for i in range(3):
    last = i
print(last)`, R`
int last = 0;
for (int i = 0; i < 3; i++) {
    last = i;
}
System.out.println(last);`,
"In Python a variable made inside a loop still exists after it. In Java it is gone at the [[}]], so create it before the loop. Also, a second [[def]] with the same name replaces the first one in Python. Java keeps both if their parameters differ.");

py("arrays", R`
nums = [90, 75, 60]
nums[0] = 95
print(len(nums))
for n in nums:
    print(n)
print(nums)`, R`
int[] nums = {90, 75, 60};
nums[0] = 95;
System.out.println(nums.length);
for (int n : nums) {
    System.out.println(n);
}
System.out.println(Arrays.toString(nums));`,
"An array is like a list that can never grow, so there is no [[append]]. Printing the array directly shows something like [[[I@1b6d3586]], so use [[Arrays.toString]]. The closest thing to a Python list is ArrayList, in a later lesson.");

py("grids", R`
grid = [[0] * 4 for _ in range(3)]
grid[1][2] = 5
print(len(grid))
print(len(grid[0]))
print(grid[1])`, R`
int[][] grid = new int[3][4];
grid[1][2] = 5;
System.out.println(grid.length);
System.out.println(grid[0].length);
System.out.println(Arrays.toString(grid[1]));`,
"Same idea as a list of lists, and shorter to create, because [[new int]] fills everything with zeros. Watch the edges: in Python row -1 quietly means the last row, but in Java it crashes.");

py("stringbuilder", R`
parts = "a b c".split(" ")
print("-".join(parts))
print("abc"[::-1])
print(int("42") + 1)
print(chr(ord("a") + 1))
print("7".isdigit())`, R`
String[] parts = "a b c".split(" ");
System.out.println(String.join("-", parts));
System.out.println(
    new StringBuilder("abc").reverse());
System.out.println(
    Integer.parseInt("42") + 1);
System.out.println((char) ('a' + 1));
System.out.println(Character.isDigit('7'));`,
"In Java a [[char]] already is a number, so you do not need [[ord]] and [[chr]]. Single quotes and double quotes are different things: [['a']] is a char and [[\"a\"]] is a String.");

py("recursion", R`
def power(base, n):
    if n == 0:
        return 1
    return base * power(base, n - 1)

print(power(2, 5))`, R`
static int power(int base, int n) {
    if (n == 0) return 1;
    return base * power(base, n - 1);
}
---
System.out.println(power(2, 5));`,
"The idea is identical. The surprise is size: Python numbers grow forever, but a Java [[int]] stops at about 2.1 billion and then wraps around to a wrong answer. Use [[long]] for bigger results.");

py("classes", R`
class Slime:
    def __init__(self):
        self.health = 30

    def hit(self, n):
        self.health -= n

a = Slime()
b = a
a.hit(10)
print(b.health)`, R`
class Slime {
    int health = 30;

    void hit(int n) {
        health -= n;
    }
}
---
Slime a = new Slime();
Slime b = a;
a.hit(10);
System.out.println(b.health);`,
"Java methods do not list [[self]]. You create objects with [[new]], and write the fields at the top with their types. References work the same in both, and Python's [[None]] is Java's [[null]].");

py("constructors", R`
class Hero:
    def __init__(self, name, hp=100):
        self.name = name
        self.hp = hp

h = Hero("Noa")
print(h.name, h.hp)`, R`
class Hero {
    String name;
    int hp;

    Hero(String name, int hp) {
        this.name = name;
        this.hp = hp;
    }

    Hero(String name) {
        this(name, 100);
    }
}
---
Hero h = new Hero("Noa");
System.out.println(h.name + " " + h.hp);`,
"[[__init__]] becomes a method named like the class, and [[self]] becomes [[this]]. Python allows one [[__init__]] with default values. Java has no default values, so you write a second constructor.");

py("encapsulation", R`
class Battery:
    def __init__(self):
        self._level = 90

    def charge(self, n):
        self._level = min(100, self._level + n)

    def get_level(self):
        return self._level

b = Battery()
b.charge(50)
print(b.get_level())`, R`
class Battery {
    private int level = 90;

    public void charge(int n) {
        level = Math.min(100, level + n);
    }

    public int getLevel() {
        return level;
    }
}
---
Battery b = new Battery();
b.charge(50);
System.out.println(b.getLevel());`,
"In Python the underscore in [[_level]] is only a polite request. In Java [[private]] is a real lock: [[b.level = 999;]] in another class does not compile.");

py("static", R`
class Dog:
    legs = 4

    def __init__(self, name):
        self.name = name

    @staticmethod
    def years(age):
        return age * 7

print(Dog.legs)
print(Dog.years(3))`, R`
class Dog {
    static int legs = 4;
    String name;

    Dog(String name) {
        this.name = name;
    }

    static int years(int age) {
        return age * 7;
    }
}
---
System.out.println(Dog.legs);
System.out.println(Dog.years(3));`,
"A variable written directly under a Python [[class]] is shared by all objects. In Java, a field there belongs to each object unless you add [[static]].");

py("inheritance", R`
class Enemy:
    def __init__(self, hp):
        self.hp = hp

    def attack(self):
        return 5

class Boss(Enemy):
    def __init__(self):
        super().__init__(200)

    def attack(self):
        return super().attack() * 3

b = Boss()
print(b.hp, b.attack())`, R`
class Enemy {
    int hp;

    Enemy(int hp) {
        this.hp = hp;
    }

    int attack() {
        return 5;
    }
}

class Boss extends Enemy {
    Boss() {
        super(200);
    }

    @Override
    int attack() {
        return super.attack() * 3;
    }
}
---
Boss b = new Boss();
System.out.println(b.hp + " " + b.attack());`,
"[[class Boss(Enemy)]] becomes [[class Boss extends Enemy]], and [[super().__init__(200)]] becomes [[super(200);]]. Python lets a class have several parents. Java allows one.");

py("polymorphism", R`
from abc import ABC, abstractmethod

class Pet(ABC):
    @abstractmethod
    def food(self):
        pass

class Cat(Pet):
    def food(self):
        return "fish"

class Cow(Pet):
    def food(self):
        return "grass"

for p in [Cat(), Cow()]:
    print(p.food())`, R`
abstract class Pet {
    abstract String food();
}

class Cat extends Pet {
    String food() {
        return "fish";
    }
}

class Cow extends Pet {
    String food() {
        return "grass";
    }
}
---
for (Pet p : new Pet[] {new Cat(), new Cow()}) {
    System.out.println(p.food());
}`,
"Python would run this loop without any shared parent. Java must know at compile time that everything in the array has [[food()]], and the parent type [[Pet]] is that promise. [[isinstance(p, Cat)]] becomes [[p instanceof Cat]].");

py("interfaces", R`
class Duck:
    def fly(self):
        print("Flap")

class Plane:
    def fly(self):
        print("Zoom")

for x in [Duck(), Plane()]:
    x.fly()`, R`
interface Flyer {
    void fly();
}

class Duck implements Flyer {
    public void fly() {
        System.out.println("Flap");
    }
}

class Plane implements Flyer {
    public void fly() {
        System.out.println("Zoom");
    }
}
---
for (Flyer x : List.of(new Duck(), new Plane())) {
    x.fly();
}`,
"Python just tries [[x.fly()]] and crashes if it is missing. Java wants the promise in writing: [[implements Flyer]]. In return, a forgotten method is found before the program runs.");

py("enums-records", R`
from enum import Enum
from dataclasses import dataclass

class Level(Enum):
    EASY = 1
    HARD = 2

@dataclass(frozen=True)
class Point:
    x: int
    y: int

p = Point(3, 4)
print(p.x)
print(p == Point(3, 4))
print(Level.HARD.name)`, R`
enum Level { EASY, HARD }

record Point(int x, int y) {}
---
Point p = new Point(3, 4);
System.out.println(p.x());
System.out.println(p.equals(new Point(3, 4)));
System.out.println(Level.HARD);`,
"A record is Java's version of a frozen [[dataclass]]. Read its values with brackets, [[p.x()]], and compare records with [[equals]].");

py("object-methods", R`
class Pin:
    def __init__(self, code):
        self.code = code

    def __str__(self):
        return f"Pin {self.code}"

    def __eq__(self, o):
        return (isinstance(o, Pin)
                and self.code == o.code)

    def __hash__(self):
        return hash(self.code)

print(Pin(7))
print(Pin(7) == Pin(7))`, R`
class Pin {
    int code;

    Pin(int code) {
        this.code = code;
    }

    public String toString() {
        return "Pin " + code;
    }

    public boolean equals(Object o) {
        return o instanceof Pin p
            && code == p.code;
    }

    public int hashCode() {
        return Objects.hash(code);
    }
}
---
System.out.println(new Pin(7));
System.out.println(new Pin(7).equals(new Pin(7)));`,
"[[__str__]] is [[toString]], [[__eq__]] is [[equals]] and [[__hash__]] is [[hashCode]]. One big difference: writing [[__eq__]] changes what [[==]] does in Python. In Java [[==]] never changes, so you must call [[equals]].");

py("arraylist", R`
nums = []
nums.append(5)
nums.append(7)
nums.append(9)
nums[0] = 6
print(nums.pop(1))
print(len(nums))
print(9 in nums)
print(nums)`, R`
List<Integer> nums = new ArrayList<>();
nums.add(5);
nums.add(7);
nums.add(9);
nums.set(0, 6);
System.out.println(nums.remove(1));
System.out.println(nums.size());
System.out.println(nums.contains(9));
System.out.println(nums);`,
"This is your Python list, but square brackets do not work on it: use [[get]] and [[set]]. Careful with [[remove]]: Python's [[nums.remove(1)]] deletes the **value** 1, while Java's [[nums.remove(1)]] with an int deletes the item at **position** 1.");

py("hashmap", R`
stock = {"apple": 3}
stock["pear"] = 5
print(stock.get("fig", 0))
print("pear" in stock)
total = 0
for name, n in stock.items():
    total += n
print(total)`, R`
Map<String, Integer> stock = new HashMap<>();
stock.put("apple", 3);
stock.put("pear", 5);
System.out.println(stock.getOrDefault("fig", 0));
System.out.println(stock.containsKey("pear"));
int total = 0;
for (var e : stock.entrySet()) {
    total += e.getValue();
}
System.out.println(total);`,
"A HashMap is a [[dict]] without its order: Python remembers the order you added keys, and HashMap does not. A missing key also differs: [[stock[\"fig\"]]] crashes in Python, but [[get]] quietly gives [[null]] in Java.");

py("sets-queues", R`
from collections import deque

seen = {1, 2}
seen.add(2)
print(len(seen))

line = deque()
line.append("A")
line.append("B")
print(line.popleft())

plates = [1, 2]
print(plates.pop())`, R`
Set<Integer> seen = new HashSet<>();
seen.add(1);
seen.add(2);
seen.add(2);
System.out.println(seen.size());

Queue<String> line = new ArrayDeque<>();
line.offer("A");
line.offer("B");
System.out.println(line.poll());

Deque<Integer> plates = new ArrayDeque<>();
plates.push(1);
plates.push(2);
System.out.println(plates.pop());`,
"In Python a normal list is your stack. In Java use ArrayDeque for both jobs. On an empty queue, [[popleft()]] crashes in Python, while [[poll()]] gives [[null]].");

py("generics", R`
def last(items):
    return items[-1]

print(last([1, 2, 3]))
print(last(["a", "b"]))`, R`
static <T> T last(List<T> items) {
    return items.get(items.size() - 1);
}
---
System.out.println(last(List.of(1, 2, 3)));
System.out.println(last(List.of("a", "b")));`,
"Python never checks types, so one function works for everything and mistakes show up while it runs. [[T]] lets one Java method work for every type and still be checked first.");

py("exceptions", R`
try:
    n = int("abc")
    print(n)
except ValueError:
    print("Not a number")
finally:
    print("Done")

def check(age):
    if age < 0:
        raise ValueError("Bad age")`, R`
static void check(int age) {
    if (age < 0) {
        throw new IllegalArgumentException(
            "Bad age");
    }
}
---
try {
    int n = Integer.parseInt("abc");
    System.out.println(n);
} catch (NumberFormatException e) {
    System.out.println("Not a number");
} finally {
    System.out.println("Done");
}`,
"[[except]] is [[catch]] and [[raise]] is [[throw]]. In Java you always write the type and a name for the exception, and you create it with [[new]].");

py("files", R`
with open("note.txt", "w") as f:
    f.write("hi")

with open("note.txt") as f:
    print(f.read())`, R`
Path path = Path.of("note.txt");
try (var f = Files.newBufferedWriter(path)) {
    f.write("hi");
}

System.out.println(Files.readString(path));`,
"Python's [[with]] is Java's [[try (...)]]: both close the file for you. What is new is the **checked** exception. Python never forces you to handle a file error, but Java does not compile until you catch it or add [[throws]].");

py("lambdas", R`
shout = lambda s: s.upper() + "!"
is_big = lambda n: n > 100

print(shout("go"))
print(is_big(7))`, R`
Function<String, String> shout =
    s -> s.toUpperCase() + "!";
Predicate<Integer> isBig = n -> n > 100;

System.out.println(shout.apply("go"));
System.out.println(isBig.test(7));`,
"[[lambda x: ...]] becomes [[x -> ...]]. In Python you call it like a function. In Java you call its method, such as [[apply]] or [[test]]. A Java lambda may also have a whole block in [[{ }]], not just one expression.");

py("sorting", R`
words = ["fig", "banana", "kiwi"]
words.sort(key=len, reverse=True)
print(words[0])
words.sort()
print(words[0])`, R`
List<String> words = new ArrayList<>(
    List.of("fig", "banana", "kiwi"));
words.sort(Comparator
    .comparingInt(String::length).reversed());
System.out.println(words.get(0));
words.sort(null);
System.out.println(words.get(0));`,
"[[key=]] becomes a [[Comparator]], and [[reverse=True]] becomes [[.reversed()]]. Where Python breaks ties with a tuple as the key, Java adds [[.thenComparing(...)]].");

py("streams", R`
nums = [1, 5, 8, 3]
big = [n * 10 for n in nums if n > 2]
print(big)
print(sum(nums))
print(any(n > 7 for n in nums))`, R`
List<Integer> nums = List.of(1, 5, 8, 3);
var big = nums.stream()
    .filter(n -> n > 2)
    .map(n -> n * 10)
    .toList();
System.out.println(big);
System.out.println(
    nums.stream().mapToInt(n -> n).sum());
System.out.println(
    nums.stream().anyMatch(n -> n > 7));`,
"A stream is a list comprehension taken apart. The [[if]] at the end is [[filter]], and the part at the front is [[map]]. In Java you read it from top to bottom.");

py("collectors", R`
from collections import Counter

pets = ["cat", "dog", "cat"]
print(", ".join(pets))
print(Counter(pets)["cat"])
print(max([], default=0))`, R`
List<String> pets = List.of("cat", "dog", "cat");
System.out.println(pets.stream()
    .collect(Collectors.joining(", ")));
Map<String, Long> count = pets.stream()
    .collect(Collectors.groupingBy(
        p -> p, Collectors.counting()));
System.out.println(count.get("cat"));
System.out.println(
    IntStream.empty().max().orElse(0));`,
"[[groupingBy]] with [[counting()]] is Python's [[Counter]]. In Python, \"nothing found\" is often [[None]], and it is easy to forget. An [[Optional]] makes you say what should happen, like [[default=0]].");

py("modern", R`
text = """one
two"""
print(text)

box = 5
if isinstance(box, int):
    print(box + 1)`, R`
var text = """
    one
    two""";
System.out.println(text);

Object box = 5;
if (box instanceof Integer n) {
    System.out.println(n + 1);
}`,
"[[var]] looks like Python but is not the same: Java still fixes the type on that line. In a text block, the opening [[\"\"\"]] must be the last thing on its line, and the shared indentation is removed.");

py("bigo", R`
nums = list(range(1000))
fast = set(nums)
print(999 in nums)
print(999 in fast)`, R`
List<Integer> nums = new ArrayList<>();
for (int i = 0; i < 1000; i++) nums.add(i);
Set<Integer> fast = new HashSet<>(nums);
System.out.println(nums.contains(999));
System.out.println(fast.contains(999));`,
"Big-O is the same in every language. Searching a list looks at the items one by one, O(n). Searching a set or dict jumps to the right place, O(1), just like HashSet and HashMap.");

py("threads", R`
from concurrent.futures import (
    ThreadPoolExecutor)

with ThreadPoolExecutor() as pool:
    f = pool.submit(lambda: 6 * 7)
    print(f.result())`, R`
ExecutorService pool =
    Executors.newFixedThreadPool(2);
Future<Integer> f = pool.submit(() -> 6 * 7);
System.out.println(f.get());
pool.shutdown();`,
"The tools look almost the same. The difference is inside: standard Python normally runs only one thread's Python code at a time. Java threads really run together on several cores, so they can be much faster.");

py("real-projects", R`
from game.enemies import Boss

def test_boss():
    assert Boss().attack() == 15`, R`
import game.enemies.Boss;

class BossTest {
    @Test
    void attackIsStrong() {
        assertEquals(15, new Boss().attack());
    }
}`,
"What you know has a twin here: [[pip]] is Maven or Gradle, and [[pytest]] is JUnit. Java also has one more step: the whole program is compiled before it runs, so a typo in a rare branch is found right away.");

py("cp-digits", R`
n = 472
print(n % 10)
print(n // 10)`, R`
int n = 472;
System.out.println(n % 10);
System.out.println(n / 10);`,
"In Python you might write [[str(n)]] and loop over the text. Here the math does it, and one [[/]] is enough, because both numbers are ints.");

py("cp-average", R`
total = 7
count = 2
print(total / count)`, R`
int total = 7;
int count = 2;
System.out.println((double) total / count);`,
"Python's [[/]] always gives a decimal, so you never had to think about it. In Java, [[total / count]] with two ints gives 3.");

py("cp-caesar", R`
c = "f"
print(chr(ord(c) + 1))`, R`
char c = 'f';
System.out.println((char) (c + 1));`,
"[[ord]] happens by itself and [[(char)]] is your [[chr]]. If you forget the [[(char)]], Java prints the number 103.");

py("cp-anagram", R`
letters = sorted("banana")
print("".join(letters))`, R`
char[] letters = "banana".toCharArray();
Arrays.sort(letters);
System.out.println(new String(letters));`,
"[[sorted()]] gives back a new list. [[Arrays.sort]] returns nothing and changes the array itself. Two Python lists can be compared with [[==]], but Java arrays need [[Arrays.equals]].");

py("cp-inplace", R`
a = [1, 2, 3]
a[0], a[2] = a[2], a[0]
print(a)`, R`
int[] a = {1, 2, 3};
int temp = a[0];
a[0] = a[2];
a[2] = temp;
System.out.println(Arrays.toString(a));`,
"Python can swap in one line. Java cannot, so you need [[temp]] to keep one value safe. Passing the array to a method works like passing a Python list: the method changes the original.");

py("cp-text", R`
for c in "Hey":
    print(c.lower())`, R`
String text = "Hey";
for (int i = 0; i < text.length(); i++) {
    char c = text.charAt(i);
    System.out.println(
        Character.toLowerCase(c));
}`,
"Python loops straight over the letters. In Java you go by position with [[charAt(i)]]. Compare chars with [[==]] and single quotes, as in [[c == 'a']].");

py("cp-playlist", R`
names = []
names.append("Creep")
print(len(names))`, R`
String[] names = new String[10];
int size = 0;
names[size] = "Creep";
size++;
System.out.println(size);`,
"A Python list counts for you. An array always has all its places, so [[names.length]] is 10 here even with one song. That is why you keep your own counter.");

py("cp-shared", R`
class Artist:
    def __init__(self, name):
        self.name = name

a = Artist("Radiohead")
b = a
b.name = "The Smile"
print(a.name)
print(a is b)`, R`
class Artist {
    String name;

    Artist(String name) {
        this.name = name;
    }
}
---
Artist a = new Artist("Radiohead");
Artist b = a;
b.name = "The Smile";
System.out.println(a.name);
System.out.println(a == b);`,
"Python objects are shared in exactly the same way. Java's [[==]] on objects is Python's [[is]]: are these the very same object?");

py("cp-copy", R`
import copy

a = [[1], [2]]
shallow = copy.copy(a)
deep = copy.deepcopy(a)
a[0][0] = 99
print(shallow[0][0])
print(deep[0][0])`, R`
int[][] a = {{1}, {2}};
int[][] shallow = {a[0], a[1]};
int[][] deep = {{a[0][0]}, {a[1][0]}};
a[0][0] = 99;
System.out.println(shallow[0][0]);
System.out.println(deep[0][0]);`,
"Python has [[copy.deepcopy]] ready for you. In Java you write the copying yourself, and a copy constructor is the place for it.");

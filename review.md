### Code Review: Riya

Riya, you have a really strong logical foundation. Your Java code handles the analytics better than most, and your JavaScript array methods are spot on. However, your submission has a major organizational problem. The files are completely scattered without any folder hierarchy , and your Java naming conventions are breaking standard rules. In enterprise environments—like financial systems or large-scale production apps—these structural standards are non-negotiable.

Let's break down the modules.

**Currency Converter (Web)**
Your logic for calculating the conversion is mathematically sound, but you are using highly outdated syntax to get there.

* **Legacy Code:** You used `XMLHttpRequest` to handle your network calls.  While this technically works and shows you understand asynchronous callbacks, `XMLHttpRequest` is a legacy pattern from over a decade ago. It results in clunky code. Modern applications use the `fetch()` API with `async/await`. Transitioning to `fetch` will make your code much cleaner and easier to maintain.

**Student Dashboard (Web)**
This is a very solid implementation, especially with your use of `localStorage` to persist data. Using the nullish coalescing operator (`??`) to handle the initial empty state is a fantastic, modern touch.

* **Mixing UI Paradigms:** You have a slight architectural inconsistency. In your `takeInput` function, you push the new student to your `students` array, and then you *manually* create DOM elements (`tr`, `td`) to append them to the table. However, you already wrote a perfect `displayStudents` function that builds the UI from the array state! Instead of manually appending nodes in `takeInput`, just push the data to the array, update `localStorage`, and call `displayStudents(students)`. Let your state drive your UI consistently.
* **The `removeChild` Risk:** In your display function, you clear the table using `table.removeChild(table.lastChild)`. Be very careful here. Browsers automatically wrap table rows inside a `<tbody>` tag behind the scenes. Your `lastChild` might actually be the `tbody` itself, meaning you could accidentally delete the structural container of your table.

**Weather Analysis Engine (Java)**
Your backend logic is excellent. You correctly parsed the data, handled the analytics (Hottest Temp, Average Temp), and successfully caught the `NumberFormatException` to filter out dirty data. However, the structure needs immediate attention.

* **Naming Conventions:** Your file is named `gamedayPgm4.java` and your main class is `gamedayPgm4`. Java strictly enforces PascalCase for class names—they must start with a capital letter (e.g., `GamedayProgram4`).  Furthermore, you named your data object `CorrectObjects`. Classes should be descriptive nouns representing the data they hold, like `WeatherRecord`.

* **Critical Crash Risk (Divide by Zero):** At the end of your program, you calculate the average temperature for a target city: `System.out.println("Average temperature is: "+(sum/count));`. If the user types a city name that doesn't exist in the data (or has a typo), `count` will be `0`. Dividing by zero in Java throws an `ArithmeticException` and will crash your entire application.  Always wrap divisions in a safety check (`if (count > 0)`).

**Bonus Challenge (Consecutive 1s)**
Excellent work on `Solution.java`. Your logic to track the current streak and update the maximum length is flawless, and wrapping the scanner in a `try-catch` for `NoSuchElementException` is very defensively programmed.

**Next Steps:**
First, put these files into proper `web/` and `src/` folders. Rename your Java files to follow PascalCase. In your JavaScript, refactor those `XMLHttpRequest` blocks into modern `fetch()` calls. Finally, add a safety check to your Java average calculation so bad user input doesn't crash the program!
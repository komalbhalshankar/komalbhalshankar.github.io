// ---------- DOM HELPERS ----------
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));


// ---------- YEAR UPDATE ----------
$("#year").textContent = new Date().getFullYear();


// ---------- MOBILE MENU ----------
const hamburger = $("#hamburger");
const mobileMenu = $("#mobile-menu");

if (hamburger) {
    hamburger.addEventListener("click", () => {
        const expanded = hamburger.getAttribute("aria-expanded") === "true";
        hamburger.setAttribute("aria-expanded", !expanded);
        mobileMenu.classList.toggle("hidden");
    });
}

$$("#mobile-menu .nav-link").forEach(link =>
    link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        hamburger.setAttribute("aria-expanded", "false");
    })
);


// ---------- THEME TOGGLE FIXED ----------
const themeToggle = $("#theme-toggle");
const themeIcon = $("#theme-icon");
const LS_THEME = "portfolio-theme";

function applyTheme(theme) {
    if (theme === "dark") {
        document.documentElement.classList.add("dark");
        themeIcon.textContent = "☀️";
    } else {
        document.documentElement.classList.remove("dark");
        themeIcon.textContent = "🌙";
    }
}

applyTheme(localStorage.getItem(LS_THEME) || "light");

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const newTheme = document.documentElement.classList.contains("dark") ? "light" : "dark";
        localStorage.setItem(LS_THEME, newTheme);
        applyTheme(newTheme);
    });
}


// ---------- SCROLLSPY ----------
const sections = $$("main section[id]");
const navLinks = $$(".nav-link");

const navMap = {};
navLinks.forEach(a => {
    const id = a.getAttribute("href");
    if (id && id.startsWith("#")) navMap[id.slice(1)] = a;
});

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            const id = entry.target.id;
            if (entry.isIntersecting) {
                navLinks.forEach(l => l.classList.remove("text-primary", "font-semibold"));
                navMap[id]?.classList.add("text-primary", "font-semibold");
            }
        });
    },
    { threshold: 0.4 }
);

sections.forEach(s => observer.observe(s));


// ---------- DEV DEMO: CODE SNIPPETS ----------
const snippets = [
    {
        title: "OOP — Simple Java Class",
        code: `public class Person {
  private String name;

  public Person(String name) {
    this.name = name;
  }

  public String getName() {
    return name;
  }

  public static void main(String[] args) {
    Person p = new Person("Komal");
    System.out.println(p.getName());
  }
}`
    },
    {
        title: "Java Streams — Filter & Map",
        code: `List<String> names = List.of("A","B","C");
List<String> filtered = names.stream()
  .filter(s -> s.startsWith("A"))
  .map(String::toUpperCase)
  .toList();`
    },
    {
        title: "SQL JOIN Example",
        code: `SELECT e.id, e.name, d.name AS dept
FROM employees e
JOIN departments d ON e.dept_id = d.id
WHERE d.name = 'Engineering';`
    }
];

let index = 0;

const codeblock = $("#codeblock");
const prevBtn = $("#prev-snippet");
const nextBtn = $("#next-snippet");
const copyBtn = $("#copy-code");

function showSnippet(i) {
    index = (i + snippets.length) % snippets.length;
    codeblock.textContent = snippets[index].code;
}

showSnippet(0);

if (prevBtn) prevBtn.addEventListener("click", () => showSnippet(index - 1));
if (nextBtn) nextBtn.addEventListener("click", () => showSnippet(index + 1));

if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
        await navigator.clipboard.writeText(snippets[index].code);
        copyBtn.textContent = "Copied!";
        setTimeout(() => (copyBtn.textContent = "Copy"), 1500);
    });
}


// ---------- FAUX TERMINAL ----------
const terminal = $("#terminal");
const terminalInput = $("#terminal-input");
const terminalRun = $("#terminal-run");

function tWrite(msg) {
    const div = document.createElement("div");
    div.textContent = msg;
    terminal.appendChild(div);
    terminal.scrollTop = terminal.scrollHeight;
}

function tClear() {
    terminal.innerHTML = "";
}

tWrite("> Welcome to Komal's terminal — type 'help'");

function handleCommand(cmd) {
    const c = cmd.trim().toLowerCase();

    if (c === "help") return tWrite("Commands: help, show java, show sql, clear, run java");
    if (c === "clear") return tClear();
    if (c === "show java") return tWrite(snippets[0].code);
    if (c === "show sql") return tWrite(snippets[2].code);
    if (c === "run java") {
        tWrite("Compiling...");
        setTimeout(() => tWrite("Running... Output → Komal"), 900);
        return;
    }

    tWrite("Unknown command: " + cmd);
}

if (terminalRun) {
    terminalRun.addEventListener("click", () => {
        handleCommand(terminalInput.value);
        terminalInput.value = "";
    });
}

if (terminalInput) {
    terminalInput.addEventListener("keydown", e => {
        if (e.key === "Enter") {
            handleCommand(terminalInput.value);
            terminalInput.value = "";
        }
    });
}


// ---------- CONTACT FORM ----------
const sendBtn = $("#send-btn");
const statusEl = $("#contact-status");

if (sendBtn) {
    sendBtn.addEventListener("click", () => {
        const name = $("#name").value.trim();
        const email = $("#email").value.trim();
        const msg = $("#message").value.trim();

        if (!name || !email || !msg) {
            statusEl.textContent = "Please fill all fields";
            return;
        }

        const subject = encodeURIComponent("Portfolio Message from " + name);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);

        window.location.href = `mailto:komalbhalshankar436@gmail.com?subject=${subject}&body=${body}`;

        statusEl.textContent = "Opening email client...";
    });
}


//
// ----- SKILL LOGGING -----
const logBox = document.getElementById("skill-log");

function logSkill(msg) {
  const line = document.createElement("div");
  line.textContent = `[LOG ${new Date().toLocaleTimeString()}] ${msg}`;
  logBox.appendChild(line);
  logBox.scrollTop = logBox.scrollHeight;
}

$$(".skill-tile").forEach(btn => {
  btn.addEventListener("click", () => {
    logSkill(`User explored skill: ${btn.textContent}`);
  });
});

//
document.addEventListener("DOMContentLoaded", function () {
    initThemeToggle();
    initPageTransitions();
    initPasswordToggles();
    initPasswordStrength();
    initFormHandlers();
});

function initThemeToggle() {
    const toggleButton = document.getElementById("theme-toggle");
    if (!toggleButton) {
        return;
    }

    const icon = toggleButton.querySelector("i");
    const savedTheme = localStorage.getItem("theme-preference");
    if (savedTheme === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    }
    updateThemeIcon(icon);

    toggleButton.addEventListener("click", function () {
        const currentTheme = document.documentElement.getAttribute("data-theme");
        const nextTheme = currentTheme === "dark" ? "light" : "dark";

        if (nextTheme === "dark") {
            document.documentElement.setAttribute("data-theme", "dark");
        } else {
            document.documentElement.removeAttribute("data-theme");
        }

        localStorage.setItem("theme-preference", nextTheme);
        updateThemeIcon(icon);
    });
}

function updateThemeIcon(iconElement) {
    if (!iconElement) {
        return;
    }
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    iconElement.className = isDark ? "bi bi-sun-fill" : "bi bi-moon-stars-fill";
}

function initPageTransitions() {
    document.body.classList.add("page-ready");

    const links = document.querySelectorAll("a[data-transition]");
    links.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const href = link.getAttribute("href");
            if (!href || href.startsWith("#")) {
                return;
            }

            event.preventDefault();
            document.body.classList.add("page-leave");

            window.setTimeout(function () {
                window.location.href = href;
            }, 180);
        });
    });
}

function initPasswordToggles() {
    const toggleButtons = document.querySelectorAll("[data-toggle-target]");
    toggleButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            const targetSelector = button.getAttribute("data-toggle-target");
            const input = document.querySelector(targetSelector);
            if (!input) {
                return;
            }

            const icon = button.querySelector("i");
            const isPassword = input.type === "password";
            input.type = isPassword ? "text" : "password";
            if (icon) {
                icon.className = isPassword ? "bi bi-eye-slash" : "bi bi-eye";
            }
        });
    });
}

function initPasswordStrength() {
    const passwordInput = document.getElementById("register-password");
    const strengthBar = document.getElementById("strength-bar");
    const strengthText = document.getElementById("strength-text");
    if (!passwordInput || !strengthBar || !strengthText) {
        return;
    }

    passwordInput.addEventListener("input", function () {
        const password = passwordInput.value;
        const score = calculateStrength(password);

        let text = "Very Weak";
        let className = "bg-danger";
        if (score >= 4) {
            text = "Strong";
            className = "bg-success";
        } else if (score >= 3) {
            text = "Good";
            className = "bg-info";
        } else if (score >= 2) {
            text = "Fair";
            className = "bg-warning";
        }

        const width = Math.max(10, score * 20);
        strengthBar.style.width = width + "%";
        strengthBar.className = "progress-bar " + className;
        strengthText.textContent = "Password strength: " + text;
    });
}

function calculateStrength(password) {
    let score = 0;
    if (password.length >= 8) {
        score += 1;
    }
    if (/[A-Z]/.test(password)) {
        score += 1;
    }
    if (/[a-z]/.test(password)) {
        score += 1;
    }
    if (/[0-9]/.test(password)) {
        score += 1;
    }
    if (/[^A-Za-z0-9]/.test(password)) {
        score += 1;
    }
    return score;
}

function initFormHandlers() {
    const forms = document.querySelectorAll(".needs-validation");
    forms.forEach(function (form) {
        const passwordField = form.querySelector("#register-password");
        const confirmPasswordField = form.querySelector("#confirm-password");

        if (confirmPasswordField && passwordField) {
            confirmPasswordField.addEventListener("input", function () {
                syncPasswordMatchValidation(passwordField, confirmPasswordField);
            });
            passwordField.addEventListener("input", function () {
                syncPasswordMatchValidation(passwordField, confirmPasswordField);
            });
        }

        form.addEventListener("submit", function (event) {
            if (confirmPasswordField && passwordField) {
                syncPasswordMatchValidation(passwordField, confirmPasswordField);
            }

            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
                form.classList.add("was-validated");
                return;
            }

            form.classList.add("was-validated");
            const submitButton = form.querySelector("button[type='submit']");
            if (submitButton) {
                setLoadingState(submitButton, true);
            }

            const redirectPath = form.getAttribute("data-redirect");
            if (redirectPath) {
                event.preventDefault();
                window.setTimeout(function () {
                    window.location.href = redirectPath;
                }, 750);
            }
        });
    });
}

function syncPasswordMatchValidation(passwordField, confirmPasswordField) {
    const doNotMatch = passwordField.value !== confirmPasswordField.value;
    if (doNotMatch) {
        confirmPasswordField.setCustomValidity("Passwords do not match.");
    } else {
        confirmPasswordField.setCustomValidity("");
    }
}

function setLoadingState(button, isLoading) {
    const label = button.querySelector(".btn-label");
    const spinner = button.querySelector(".spinner-border");

    button.disabled = isLoading;
    if (label) {
        label.textContent = isLoading ? "Please wait..." : label.textContent;
    }
    if (spinner) {
        spinner.classList.toggle("d-none", !isLoading);
    }
}

console.log("script.js подключен");
const myButton = document.querySelector("#myButton");
const result = document.querySelector("#result");

myButton.addEventListener("click", function () {
    result.textContent = "Кнопка работает!";
});




const menuButton = document.querySelector("#menuButton");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", function () {
    navigation.classList.toggle("open");

    menuButton.setAttribute(
        "aria-expanded",
        navigation.classList.contains("open")
    );
});






const rules = {
    name: function (value) {
        if (!value.trim()) return "Введите имя";
        if (value.trim().length < 2) {
            return "Имя — не короче 2 символов";
        }
        return "";
    },

    email: function (value) {
        if (!value.trim()) return "Введите e-mail";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            return "Проверьте формат: name@example.ru";
        }
        return "";
    },

    phone: function (value) {
        if (!value.trim()) return "Введите телефон";
        if (value.replace(/\D/g, "").length !== 11) {
            return "Номер должен содержать 11 цифр";
        }
        return "";
    },

    message: function (value) {
        if (value.trim().length < 10) {
            return "Опишите вопрос: не меньше 10 символов";
        }
        return "";
    },

    consent: function (checked) {
        if (!checked) return "Нужно согласие на обработку данных";
        return "";
    }
};



function checkField(field, errorElement, rule) {
    const error = rule(
        field.type === "checkbox" ? field.checked : field.value
    );

    errorElement.textContent = error;

    if (error) {
        field.classList.add("invalid");
    } else {
        field.classList.remove("invalid");
    }

    return !error;
}


const nameField = document.querySelector("#name");
const emailField = document.querySelector("#email");
const phoneField = document.querySelector("#phone");
const messageField = document.querySelector("#message");
const consentField = document.querySelector("#consent");







const form = document.querySelector("#contactForm");
const successMessage = document.querySelector("#successMessage");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const fields = [
        {
            field: nameField,
            error: document.querySelector("#nameError"),
            rule: rules.name
        },
        {
            field: emailField,
            error: document.querySelector("#emailError"),
            rule: rules.email
        },
        {
            field: phoneField,
            error: document.querySelector("#phoneError"),
            rule: rules.phone
        },
        {
            field: messageField,
            error: document.querySelector("#messageError"),
            rule: rules.message
        },
        {
            field: consentField,
            error: document.querySelector("#consentError"),
            rule: rules.consent
        }
    ];

    let firstInvalid = null;

    fields.forEach(function (item) {
        const isValid = checkField(
            item.field,
            item.error,
            item.rule
        );

        if (!isValid && firstInvalid === null) {
            firstInvalid = item.field;
        }
    });

    if (firstInvalid) {
        firstInvalid.focus();
        successMessage.textContent = "";
    } else {
        successMessage.textContent = "Форма успешно отправлена!";
        form.reset();
    }
});






const charCounter = document.querySelector("#charCounter");

messageField.addEventListener("input", function () {
    charCounter.textContent = messageField.value.length + " / 500";
});
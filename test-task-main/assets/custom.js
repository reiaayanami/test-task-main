document.addEventListener("DOMContentLoaded", function () {
  const quizSection = document.getElementById("sectionQuestions");
  const toCartButton = document.getElementById("toCart");
  const userAnswers = {};

  if (quizSection) {
    quizSection.addEventListener("click", function (event) {
      if (event.target.classList.contains("answers-button")) {
        const questionElement = event.target.closest(".question");
        const questionTitle = questionElement.querySelector(
          ".question-description span"
        ).textContent;
        const answerValue = event.target.textContent;
        userAnswers[questionTitle] = answerValue.trim();
      }
    });
  }

  if (toCartButton) {
    toCartButton.addEventListener("click", function () {
      console.log("--- Відповіді користувача з тесту ---");
      console.log(userAnswers);
    });
  }

  const deliveryButton = document.getElementById("TO_DELIVERY");

  if (deliveryButton) {
    deliveryButton.addEventListener("click", function (event) {
      event.preventDefault();
      console.clear();
      console.log("Запускаємо валідацію форми...");

      const form = {
        firstName: document.getElementById("firstname"),
        lastName: document.getElementById("lastname"),
        phone: document.getElementById("phone"),
        email: document.getElementById("email"),
        country: document.getElementById("country"),
        city: document.getElementById("city"),
        zipCode: document.getElementById("zipcode"),
        address: document.getElementById("address"),
      };

      let isFormValid = true;

      function showError(field, message) {
        console.error(`Помилка в полі "${field.placeholder}": ${message}`);
        field.style.border = "2px solid red";
        isFormValid = false;
      }

      for (const key in form) {
        form[key].style.border = "";
      }

      if (form.firstName.value.trim() === "") {
        showError(form.firstName, "Це поле є обов'язковим.");
      }

      if (form.lastName.value.trim() === "") {
        showError(form.lastName, "Це поле є обов'язковим.");
      }

      const emailRegex = /^\S+@\S+\.\S+$/;
      if (!emailRegex.test(form.email.value.trim())) {
        showError(form.email, "Введіть коректну email адресу.");
      }

      const phoneRegex = /^((\+|00)33|0)[1-9](\d{2}){4}$/;
      if (!phoneRegex.test(form.phone.value.trim().replace(/\s/g, ""))) {
        showError(
          form.phone,
          "Введіть коректний номер телефону (наприклад, 0612345678)."
        );
      }

      if (form.city.value.trim() === "") {
        showError(form.city, "Це поле є обов'язковим.");
      }

      const zipRegex = /^\d{5}$/;
      if (!zipRegex.test(form.zipCode.value.trim())) {
        showError(form.zipCode, "Поштовий індекс повинен складатися з 5 цифр.");
      }

      if (form.address.value.trim() === "") {
        showError(form.address, "Це поле є обов'язковим.");
      }

      if (isFormValid) {
        console.log(
          "%cВалідація пройшла успішно!",
          "color: green; font-weight: bold;"
        );

        const formData = {
          firstName: form.firstName.value.trim(),
          lastName: form.lastName.value.trim(),
          phone: form.phone.value.trim(),
          email: form.email.value.trim(),
          country: form.country.value.trim(),
          city: form.city.value.trim(),
          zipCode: form.zipCode.value.trim(),
          address: form.address.value.trim(),
        };

        console.log("--- Дані з форми доставки ---");
        console.log(formData);
      } else {
        console.log(
          "%cФорма містить помилки. Будь ласка, виправте їх.",
          "color: red; font-weight: bold;"
        );
      }
    });
  }
});

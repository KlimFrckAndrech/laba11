const popup = document.querySelector(".popup");
const editButton = document.querySelector(".profile__edit-button");
const closeButton = popup.querySelector(".popup__close");
const formElement = popup.querySelector(".popup__form");
const nameInput = formElement.querySelector(".popup__input_type_name");
const jobInput = formElement.querySelector(".popup__input_type_job");
const profileName = document.querySelector(".profile__name");
const profileJob = document.querySelector(".profile__job");

// Открытие: подставляем в поля то, что сейчас на странице
function openPopup() {
  nameInput.value = profileName.textContent;
  jobInput.value = profileJob.textContent;
  popup.classList.add("popup_opened");
}

// Закрытие без сохранения
function closePopup() {
  popup.classList.remove("popup_opened");
}

// Сохранение по кнопке или клавише Enter
function handleFormSubmit(evt) {
  evt.preventDefault(); // не даём странице перезагрузиться
  profileName.textContent = nameInput.value;
  profileJob.textContent = jobInput.value;
  closePopup();
}

editButton.addEventListener("click", openPopup);
closeButton.addEventListener("click", closePopup);
formElement.addEventListener("submit", handleFormSubmit);

// Лайк: переключаем модификатор у нажатой кнопки
const likeButtons = document.querySelectorAll(".element__like");
likeButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const isActive = button.classList.toggle("element__like_active");
    button.setAttribute("aria-pressed", isActive);
  });
});

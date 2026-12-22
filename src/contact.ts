export function initContactForm(): void {
  const form = document.querySelector<HTMLFormElement>("#contact-form");
  const status = form?.querySelector<HTMLElement>(".contact__status");
  const submit = form?.querySelector<HTMLButtonElement>(".contact__submit");
  if (!form || !status || !submit) return;

  const messages: Record<string, string> = {
    name: "Podaj imię.",
    email: "Podaj poprawny adres e-mail.",
    message: "Napisz wiadomość.",
  };

  form
    .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")
    .forEach((field) => {
      const text = messages[field.name];
      if (!text) return;

      field.addEventListener("invalid", () => {
        // pusty email dostaje inny komunikat niż błędny format
        if (field.validity.typeMismatch) {
          field.setCustomValidity(
            "Adres e-mail wygląda na niepoprawny (brakuje np. @).",
          );
        } else {
          field.setCustomValidity(text);
        }
      });

      // po wpisaniu czegokolwiek kasujemy komunikat, inaczej pole zostanie "zablokowane"
      field.addEventListener("input", () => field.setCustomValidity(""));
    });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "";
    status.textContent = "Wysyłanie…";
    submit.disabled = true;

    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        form.reset();
        status.textContent = "Dziękuję, wiadomość została wysłana.";
      } else {
        status.textContent =
          "Nie udało się wysłać. Spróbuj ponownie lub napisz na an13@wp.pl.";
      }
    } catch {
      status.textContent = "Brak połączenia. Spróbuj ponownie za chwilę.";
    } finally {
      submit.disabled = false;
    }
  });
}

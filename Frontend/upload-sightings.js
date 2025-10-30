// upload-sighting.js
const formBox = document.querySelector(".box");
const submitBtn = formBox.querySelector(".submit");

submitBtn.addEventListener("click", async () => {
    const title = formBox.querySelector("input[type=text]").value;
    const dateInput = formBox.querySelector("input[type=datetime-local]").value;
    const location = formBox.querySelectorAll("input[type=text]")[1].value; // second text input
    const text = formBox.querySelector("textarea").value;

    // Use user-provided date if available, else current date
    const timestamp = dateInput 
        ? new Date(dateInput).toLocaleString("en-GB", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
          })
        : new Date().toLocaleString("en-GB", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
          });

    const formData = { title, timestamp, location, text };

    try {
        const res = await fetch("/api", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(formData)
        });

        if (!res.ok) throw new Error("Failed to upload sighting");

        alert("Sighting uploaded successfully!");
        // clear inputs
        formBox.querySelectorAll("input, textarea").forEach(el => el.value = "");
    } catch (err) {
        console.error(err);
        alert("Something went wrong. Check console.");
    }
});

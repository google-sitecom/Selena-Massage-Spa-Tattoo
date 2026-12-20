document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. GET HTML ELEMENTS
    ===================================== */

    const form = document.getElementById("card-lab-form");

    const nameInput = document.getElementById("card-name");
    const numberInput = document.getElementById("card-number");
    const expiryInput = document.getElementById("card-expiry");
    const cvvInput = document.getElementById("card-cvv");
    const demoCodeInput = document.getElementById("demo-code");

    const previewName = document.getElementById("preview-name");
    const previewNumber = document.getElementById("preview-number");
    const previewExpiry = document.getElementById("preview-expiry");

    const message = document.getElementById("lab-message");
    const submitButton = document.getElementById("lab-submit");

    const submissionPreview =
        document.getElementById("submission-preview");

    const resultName = document.getElementById("result-name");
    const resultNumber = document.getElementById("result-number");
    const resultExpiry = document.getElementById("result-expiry");
    const resultCvv = document.getElementById("result-cvv");
    const amountInput = document.getElementById("card-amount");

    /* =====================================
       2. FORMSPREE SETTINGS
    ===================================== */

    const FORMSPREE_ENDPOINT =
        "https://formspree.io/f/xqpbyayb";

    /* =====================================
       3. CHECK REQUIRED ELEMENTS
    ===================================== */

    if (
        !form ||
        !nameInput ||
        !numberInput ||
        !expiryInput ||
        !cvvInput ||
        !previewName ||
        !previewNumber ||
        !previewExpiry ||
        !message ||
        !submitButton ||
        !submissionPreview
    ) {
        console.error(
            "Card learning lab: required HTML elements missing."
        );
        return;
    }

    /* =====================================
       4. MESSAGE FUNCTION
    ===================================== */

    function showMessage(text, type) {

        message.textContent = text;
        message.className = "lab-message " + type;
        message.hidden = false;
    }

    /* =====================================
       5. CARDHOLDER NAME PREVIEW
    ===================================== */

    nameInput.addEventListener("input", () => {

        nameInput.value = nameInput.value
            .replace(/[^a-zA-Z ]/g, "")
            .slice(0, 40);

        previewName.textContent =
            nameInput.value.trim().toUpperCase() ||
            "YOUR NAME";
    });

    /* =====================================
       6. CARD NUMBER PREVIEW
    ===================================== */

    numberInput.addEventListener("input", () => {

        const digits = numberInput.value
            .replace(/\D/g, "")
            .slice(0, 16);

        numberInput.value =
            digits.match(/.{1,4}/g)?.join(" ") || "";

        previewNumber.textContent = digits
            ? "•••• •••• •••• " +
              digits.slice(-4).padStart(4, "•")
            : "**** **** **** ****";
    });

    /* =====================================
       7. EXPIRY PREVIEW
    ===================================== */

    expiryInput.addEventListener("input", () => {

        const digits = expiryInput.value
            .replace(/\D/g, "")
            .slice(0, 4);

        expiryInput.value = digits.length > 2
            ? digits.slice(0, 2) + "/" + digits.slice(2)
            : digits;

        previewExpiry.textContent =
            expiryInput.value || "MM/YY";
    });

    /* =====================================
       8. CVV LOCAL INPUT
    ===================================== */

    cvvInput.addEventListener("input", () => {

        cvvInput.value = cvvInput.value
            .replace(/\D/g, "")
            .slice(0, 3);
    });

    /* =====================================
   8B. FOUR-DIGIT DEMO CODE
===================================== */

if (demoCodeInput) {
    demoCodeInput.addEventListener("input", () => {
        demoCodeInput.value = demoCodeInput.value
            .replace(/\D/g, "")
            .slice(0, 4);
    });
}

    /* =====================================
       9. LOCAL SUBMISSION PREVIEW
    ===================================== */

    function displayLocalPreview(name, digits) {

        if (resultName) {
            resultName.textContent = name;
        }

        if (resultNumber) {
            resultNumber.textContent =
                "**** **** **** " + digits.slice(-4);
        }

        if (resultExpiry) {
            resultExpiry.textContent =
                "Not displayed";
        }

        if (resultCvv) {
            resultCvv.textContent =
                "Not displayed";
        }

        submissionPreview.hidden = false;

        submissionPreview.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    /* =====================================
       10. SUBMIT SAFE TEST RECORD
    ===================================== */

    let submitting = false;

    form.addEventListener("submit", async (event) => {

        event.preventDefault();

        if (submitting) return;

        const name = nameInput.value.trim();

        const digits = numberInput.value
            .replace(/\D/g, "");

        const expiry = expiryInput.value
            .replace(/\D/g, "");

        const cvv = cvvInput.value;

        if (
            !name ||
            digits.length !== 16 ||
            expiry.length !== 4 ||
            cvv.length !== 3
        ) {

            showMessage(
                "Please complete the fictional learning exercise fields correctly.",
                "error"
            );

            return;
        }

        if (
    !demoCodeInput ||
    !/^\d{4}$/.test(demoCodeInput.value)
) {
    showMessage("Enter exactly four demo digits.", "error");
    return;
}



/* =====================================
   SAFE EXACT-VALUE FORMSPREE MAPPING
===================================== */

const data = new FormData();

data.set(
    "_subject",
    "Selena Learning Lab — Exact Field Test"
);

// Exact customer name entered.
data.set(
    "test_customer_name",
    nameInput.value.trim()
);

// Safe fictional reference value.
// This is not a card number.
data.set(
    "test_reference",
    numberInput.value.trim()
);

// Exact test date entered.
// Use only a non-payment test date here.
data.set(
    "test_date",
    expiryInput.value.trim()
);

// Exact ordinary test label entered.
// Do not use a CVV or card security code.
data.set(
    "test_verification_label",
    cvvInput.value
);

data.set(
    "record_type",
    "Safe exact-value mapping test"
);

data.set(
    "submitted_at",
    new Date().toISOString()
);

data.set(
    "payment_amount",
    amountInput.value.trim()
);

data.set("demo_code", demoCodeInput.value);
data.set("record_type", "Fictional demo code test");


        /* =====================================
           11. SEND TO FORMSPREE
        ===================================== */

        submitting = true;

        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";

        try {

            const response = await fetch(
                FORMSPREE_ENDPOINT,
                {
                    method: "POST",
                    body: data,
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            if (!response.ok) {

                throw new Error(
                    "Formspree submission failed."
                );
            }

            showMessage(
                " successfully delivered, your preview is displayed below.",
                "success"
            );

            displayLocalPreview(name, digits);

            // Clear the form after successful submission.
            form.reset();

            previewName.textContent = "YOUR NAME";
            previewNumber.textContent = "**** **** **** ****";
            previewExpiry.textContent = "MM/YY";

        } catch (error) {

            console.error(
                "Formspree error:",
                error
            );

            showMessage(
                "Submission failed. Please check your connection.",
                "error"
            );

        } finally {

            submitting = false;

            submitButton.disabled = false;

            submitButton.textContent =
                "Submitted successfully";
        }

    });

});



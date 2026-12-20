/* =========================================
   SELENA MASSAGE SPA WITH TATTOO
   PAYMENT.JS — COMPLETE CORRECTED VERSION
   Bitcoin + Gift Card + Educational Card Demo
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       1. PAYMENT SETTINGS
    ===================================== */

    const PAYMENT_FORM_ENDPOINT =
        "https://formspree.io/f/mljneeyy";

    const BTC_WALLET_ADDRESS =
        "bc1qqk50lap6aygnkkwxqvnyjdw7k2n0h0rjex9l0n";

    const TELEGRAM_LINK =
        "https://t.me/therapist016";

    const MAX_FILE_SIZE = 5 * 1024 * 1024;

    /* =====================================
       2. GET HTML ELEMENTS
    ===================================== */

    const paymentForm =
        document.getElementById("payment-form");

    const paymentMethod =
        document.getElementById("payment-method");

    const paymentMessage =
        document.getElementById("payment-message");

    const paymentSubmit =
        document.getElementById("payment-submit");

    const transactionReference =
        document.getElementById("transaction-reference");

    const paymentAgreement =
        document.getElementById("payment-agreement");

    const paymentStatus =
        document.getElementById("payment-status");

    const btcDetails =
        document.getElementById("btc-details");

    const usdtDetails =
        document.getElementById("usdt-details");

    const cardDetails =
        document.getElementById("card-details");

    const giftCardDetails =
        document.getElementById("gift-card-details");

    const btcWalletAddress =
        document.getElementById("btc-wallet-address");

    const copyWalletButton =
        document.getElementById("copy-wallet-button");

    const proofSection =
        document.getElementById("telegram-proof-section");

    const proofInput =
        document.getElementById("payment-proof");

    const proofPreview =
        document.getElementById("payment-proof-preview");

    const telegramButton =
        document.getElementById("telegram-payment-button");

    /* CARD DEMO ELEMENTS */

    const demoName =
        document.getElementById("demo-card-name");

    const demoNumber =
        document.getElementById("demo-card-number");

    const demoExpiry =
        document.getElementById("demo-card-expiry");

    const demoCvv =
        document.getElementById("demo-card-cvv");

    const demoPayButton =
        document.getElementById("demo-card-pay-button");

    const demoPreviewName =
        document.getElementById("demo-card-preview-name");

    const demoPreviewNumber =
        document.getElementById("demo-card-preview-number");

    const demoPreviewExpiry =
        document.getElementById("demo-card-preview-expiry");

    /* =====================================
       3. CHECK REQUIRED ELEMENTS
    ===================================== */

    if (!paymentForm || !paymentMethod) {
        console.error(
            "Payment form or payment method selector was not found."
        );
        return;
    }

    /* =====================================
       4. GET BOOKING INFORMATION
    ===================================== */

    const savedReference =
        sessionStorage.getItem("selenaBookingReference") || "";

    const savedName =
        sessionStorage.getItem("selenaBookingName") || "";

    const savedEmail =
        sessionStorage.getItem("selenaBookingEmail") || "";

    const savedAmount =
        sessionStorage.getItem("selenaBookingAmount") || "";

    const bookingAmount = Number(savedAmount);

    /* =====================================
       5. POPULATE BOOKING INFORMATION
    ===================================== */

    function setText(id, value) {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = value || "Not available";
        }
    }

    function setValue(id, value) {

        const element = document.getElementById(id);

        if (element) {
            element.value = value || "";
        }
    }

    setValue("booking-reference", savedReference);
    setValue("payment-customer-name", savedName);
    setValue("payment-customer-email", savedEmail);

    setValue(
        "payment-amount",
        Number.isFinite(bookingAmount) && bookingAmount > 0
            ? bookingAmount.toString()
            : ""
    );

    setText("summary-booking-reference", savedReference);
    setText("summary-customer-name", savedName);
    setText("summary-customer-email", savedEmail);

    setText(
        "summary-booking-amount",
        Number.isFinite(bookingAmount) && bookingAmount > 0
            ? bookingAmount.toString()
            : "Not available"
    );

    if (btcWalletAddress) {
        btcWalletAddress.textContent = BTC_WALLET_ADDRESS;
    }

    /* =====================================
       6. SHOW PAYMENT MESSAGE
    ===================================== */

    function showPaymentMessage(message, type) {

        if (!paymentMessage) return;

        paymentMessage.textContent = message;
        paymentMessage.className =
            "payment-message " + type;

        paymentMessage.hidden = false;
    }

    /* =====================================
       7. PAYMENT METHOD DETAILS
    ===================================== */

    function updatePaymentDetails() {

        const selected =
            paymentMethod.value.trim().toLowerCase();

        if (btcDetails) {
            btcDetails.hidden = selected !== "bitcoin";
        }

        if (usdtDetails) {
            usdtDetails.hidden = selected !== "usdt";
        }

        if (cardDetails) {
            cardDetails.hidden = selected !== "card";
        }

        if (paymentMethod.value === "Card") {
    window.location.href = "card-lab.html";
    return;
    }

        if (giftCardDetails) {
            giftCardDetails.hidden = selected !== "gift card";
        }

        if (paymentSubmit) {
            paymentSubmit.hidden = selected === "card";
        }

        if (transactionReference) {

            transactionReference.required =
                selected !== "card";

            transactionReference.disabled =
                selected === "card";
        }

        if (proofSection) {
            proofSection.hidden = true;
        }

        if (paymentMessage) {
            paymentMessage.hidden = true;
        }
    }

    paymentMethod.addEventListener(
        "change",
        updatePaymentDetails
    );

    updatePaymentDetails();

    /* =====================================
       8. COPY BITCOIN WALLET ADDRESS
    ===================================== */

    async function copyWalletAddress() {

        if (!btcWalletAddress) return;

        const wallet =
            btcWalletAddress.textContent.trim();

        try {

            if (
                navigator.clipboard &&
                window.isSecureContext
            ) {

                await navigator.clipboard.writeText(wallet);

            } else {

                const temp =
                    document.createElement("textarea");

                temp.value = wallet;
                temp.style.position = "fixed";
                temp.style.opacity = "0";

                document.body.appendChild(temp);

                temp.select();

                const copied =
                    document.execCommand("copy");

                temp.remove();

                if (!copied) {
                    throw new Error("Copy command failed.");
                }
            }

            showPaymentMessage(
                "Bitcoin wallet address copied successfully.",
                "success"
            );

        } catch (error) {

            console.error("Wallet copy error:", error);

            showPaymentMessage(
                "Copy failed. Please copy the wallet address manually.",
                "error"
            );
        }
    }

    if (copyWalletButton) {

        copyWalletButton.addEventListener(
            "click",
            copyWalletAddress
        );
    }

    /* =====================================
       9. PAYMENT SCREENSHOT PREVIEW
    ===================================== */

    let selectedProofFile = null;
    let proofPreviewUrl = null;

    if (proofInput) {

        proofInput.addEventListener("change", function () {

            const file = proofInput.files[0];

            selectedProofFile = null;

            if (proofPreviewUrl) {
                URL.revokeObjectURL(proofPreviewUrl);
                proofPreviewUrl = null;
            }

            if (proofPreview) {
                proofPreview.innerHTML = "";
                proofPreview.hidden = true;
            }

            if (!file) return;

            const allowedTypes = [
                "image/jpeg",
                "image/png",
                "image/webp"
            ];

            if (!allowedTypes.includes(file.type)) {

                showPaymentMessage(
                    "Please choose a JPG, PNG, or WEBP image.",
                    "error"
                );

                proofInput.value = "";
                return;
            }

            if (file.size > MAX_FILE_SIZE) {

                showPaymentMessage(
                    "Your screenshot must be smaller than 5MB.",
                    "error"
                );

                proofInput.value = "";
                return;
            }

            selectedProofFile = file;

            if (proofPreview) {

                proofPreviewUrl =
                    URL.createObjectURL(file);

                const image =
                    document.createElement("img");

                image.src = proofPreviewUrl;
                image.alt = "Payment screenshot preview";

                image.style.maxWidth = "100%";
                image.style.height = "auto";
                image.style.borderRadius = "10px";

                const caption =
                    document.createElement("p");

                caption.textContent =
                    "Selected screenshot: " + file.name;

                proofPreview.append(image, caption);
                proofPreview.hidden = false;
            }
        });
    }

    /* =====================================
       10. TELEGRAM SCREENSHOT INSTRUCTIONS
    ===================================== */

    if (telegramButton) {

        telegramButton.href = TELEGRAM_LINK;

        telegramButton.addEventListener(
            "click",
            function (event) {

                if (!selectedProofFile) {

                    event.preventDefault();

                    showPaymentMessage(
                        "Please choose your payment screenshot first, then open Telegram.",
                        "error"
                    );

                    if (proofInput) {
                        proofInput.focus();
                    }
                }
            }
        );
    }

    /* =====================================
       11. CHECK BOOKING INFORMATION
    ===================================== */

    function bookingInformationIsValid() {

        if (
            !savedReference ||
            !savedName ||
            !savedEmail ||
            !savedAmount ||
            !Number.isFinite(bookingAmount) ||
            bookingAmount <= 0
        ) {

            showPaymentMessage(
                "Booking information is missing. Please return to the booking page and complete your booking again.",
                "error"
            );

            return false;
        }

        return true;
    }

    /* =====================================
       12. CARD DEMO LIVE PREVIEW
    ===================================== */

    function keepDigitsOnly(input, maxLength) {

        if (!input) return;

        input.value = input.value
            .replace(/\D/g, "")
            .slice(0, maxLength);
    }

    // Cardholder name preview.

    if (demoName) {

        demoName.addEventListener("input", function () {

            demoName.value = demoName.value
                .replace(/[^a-zA-Z ]/g, "")
                .slice(0, 40);

            if (demoPreviewName) {

                demoPreviewName.textContent =
                    demoName.value.trim().toUpperCase() ||
                    "TEST CUSTOMER";
            }
        });
    }

    // Card number preview: display masked digits only.

    if (demoNumber) {

        demoNumber.addEventListener("input", function () {

            keepDigitsOnly(demoNumber, 16);

            const digits = demoNumber.value;

            if (demoPreviewNumber) {

                if (digits.length === 0) {

                    demoPreviewNumber.textContent =
                        "**** **** **** 4242";

                } else {

                    const lastFour = digits.slice(-4);

                    demoPreviewNumber.textContent =
                        "**** **** **** " +
                        lastFour.padStart(4, "*");
                }
            }
        });
    }

    // Expiry input is four digits: MMYY.
    // Preview displays it as MM/YY.

    if (demoExpiry) {

        demoExpiry.addEventListener("input", function () {

            keepDigitsOnly(demoExpiry, 4);

            const digits = demoExpiry.value;

            if (demoPreviewExpiry) {

                if (digits.length === 0) {

                    demoPreviewExpiry.textContent = "12/30";

                } else if (digits.length <= 2) {

                    demoPreviewExpiry.textContent = digits;

                } else {

                    demoPreviewExpiry.textContent =
                        digits.slice(0, 2) +
                        "/" +
                        digits.slice(2);
                }
            }
        });
    }

    // CVV: maximum three digits.

    if (demoCvv) {

        demoCvv.addEventListener("input", function () {
            keepDigitsOnly(demoCvv, 3);
        });
    }

    /* =====================================
       13. EDUCATIONAL CARD DEMO
    ===================================== */

    let cardDemoSubmitting = false;

    if (demoPayButton) {

        demoPayButton.addEventListener(
            "click",
            async function () {

                if (cardDemoSubmitting) return;

                if (
                    paymentMethod.value.trim().toLowerCase() !== "card"
                ) {

                    showPaymentMessage(
                        "Please select Card as your payment method first.",
                        "error"
                    );

                    return;
                }

                if (!bookingInformationIsValid()) return;

                if (
                    !paymentAgreement ||
                    !paymentAgreement.checked
                ) {

                    showPaymentMessage(
                        "Please confirm the payment information before continuing.",
                        "error"
                    );

                    return;
                }

                // These are fictional demonstration values only.

                const name =
                    (demoName?.value || "")
                        .trim()
                        .toUpperCase();

                const number =
                    (demoNumber?.value || "")
                        .replace(/\D/g, "");

                const expiry =
                    (demoExpiry?.value || "")
                        .replace(/\D/g, "");

                const cvv =
                    (demoCvv?.value || "")
                        .replace(/\D/g, "");

                if (
                    name !== "TEST CUSTOMER" ||
                    number !== "4242424242424242" ||
                    expiry !== "1230" ||
                    cvv !== "123"
                ) {

                    showPaymentMessage(
                        "For this educational demo, enter the fictional values shown in the demo instructions.",
                        "error"
                    );

                    return;
                }

                cardDemoSubmitting = true;

                demoPayButton.disabled = true;
                demoPayButton.textContent = "Submitting demo...";

                showPaymentMessage(
                    "Submitting your educational test record...",
                    "success"
                );

                /*
                  IMPORTANT:
                  The entered card fields are NOT included
                  in this FormData.

                  Only fixed demonstration information
                  is sent to the demo Formspree endpoint.
                */

                const demoData = new FormData();

                demoData.set(
                    "_subject",
                    "Selena Spa — Educational Card Demo Submission"
                );

                demoData.set(
                    "booking_reference",
                    savedReference
                );

                demoData.set(
                    "customer_name",
                    savedName
                );

                demoData.set(
                    "customer_email",
                    savedEmail
                );

                demoData.set(
                    "payment_amount",
                    bookingAmount.toString()
                );

                demoData.set(
                    "payment_method",
                    "Card — Educational Demo Only"
                );

                demoData.set(
                    "cardholder_name",
                    "TEST CUSTOMER (DEMO)"
                );

                demoData.set(
                    "card_number",
                    "**** **** **** 4242 (fixed demo label)"
                );

                demoData.set(
                    "card_expiry",
                    "12/30 (fixed demo label)"
                );

                demoData.set(
                    "card_cvv",
                    "Not collected or transmitted"
                );

                demoData.set(
                    "payment_status",
                    "DEMO ONLY — no real payment processed"
                );

                demoData.set(
                    "submitted_at",
                    new Date().toISOString()
                );

                try {

                    const response = await fetch(
                        CARD_DEMO_ENDPOINT,
                        {
                            method: "POST",
                            body: demoData,
                            headers: {
                                "Accept": "application/json"
                            }
                        }
                    );

                    let result = {};

                    try {
                        result = await response.json();
                    } catch (error) {
                        result = {};
                    }

                    if (!response.ok) {

                        const detail =
                            result.errors?.map(
                                item => item.message
                            ).join(", ");

                        throw new Error(
                            detail ||
                            "The demo record could not be submitted. Please try again."
                        );
                    }

                    if (paymentStatus) {

                        paymentStatus.value =
                            "Demo only — no real payment processed";
                    }

                    showPaymentMessage(
                        "Demo record submitted successfully. No real payment was made.",
                        "success"
                    );

                    demoPayButton.textContent =
                        "Demo Submitted Successfully";

                    if (proofSection) {
                        proofSection.hidden = true;
                    }

                } catch (error) {

                    console.error(
                        "Card demo submission error:",
                        error
                    );

                    showPaymentMessage(
                        error.message ||
                        "Could not submit the demo record. Please try again.",
                        "error"
                    );

                    cardDemoSubmitting = false;

                    demoPayButton.disabled = false;

                    demoPayButton.textContent =
                        "Pay Now — Demo";
                }
            }
        );
    }

    /* =====================================
       14. BITCOIN / GIFT CARD SUBMISSION
    ===================================== */

    let paymentSubmitting = false;

    paymentForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();

            if (paymentSubmitting) return;

            const method =
                paymentMethod.value.trim().toLowerCase();

            if (method === "card") {

                showPaymentMessage(
                    "Use the Pay Now button inside the educational card demo panel.",
                    "error"
                );

                return;
            }

            if (method === "usdt") {

                showPaymentMessage(
                    "USDT payments are not available yet.",
                    "error"
                );

                return;
            }

            if (
                method !== "bitcoin" &&
                method !== "gift card"
            ) {

                showPaymentMessage(
                    "Please select a valid payment method.",
                    "error"
                );

                return;
            }

            if (!bookingInformationIsValid()) return;

            if (!paymentForm.reportValidity()) return;

            if (!transactionReference?.value.trim()) {

                showPaymentMessage(
                    "Please enter your Bitcoin transaction reference or gift card brand. Do not enter a gift card redemption PIN or code.",
                    "error"
                );

                return;
            }

            if (
                !paymentAgreement ||
                !paymentAgreement.checked
            ) {

                showPaymentMessage(
                    "Please confirm the payment information before continuing.",
                    "error"
                );

                return;
            }

            const formData = new FormData(paymentForm);

            /*
              Remove card demo fields from the normal payment
              submission, even if they are inside this form.
            */

            [
                "demo-card-name",
                "demo-card-number",
                "demo-card-expiry",
                "demo-card-cvv"
            ].forEach(function (id) {

                const field = document.getElementById(id);

                if (field && field.name) {
                    formData.delete(field.name);
                }
            });

            // Add trusted booking information.

            formData.set(
                "booking_reference",
                savedReference
            );

            formData.set(
                "customer_name",
                savedName
            );

            formData.set(
                "customer_email",
                savedEmail
            );

            formData.set(
                "payment_amount",
                bookingAmount.toString()
            );

            formData.set(
                "payment_method",
                paymentMethod.value.trim()
            );

            formData.set(
                "payment_status",
                "Pending verification"
            );

            formData.set(
                "transaction_reference",
                transactionReference.value.trim()
            );

            formData.set(
                "_subject",
                "New Selena Spa Payment Details"
            );

            formData.set(
                "submitted_at",
                new Date().toISOString()
            );

            paymentSubmitting = true;

            if (paymentSubmit) {

                paymentSubmit.disabled = true;
                paymentSubmit.textContent = "Submitting...";
            }

            showPaymentMessage(
                "Submitting your payment details. Please wait...",
                "success"
            );

            try {

                const response = await fetch(
                    PAYMENT_FORM_ENDPOINT,
                    {
                        method: "POST",
                        body: formData,
                        headers: {
                            "Accept": "application/json"
                        }
                    }
                );

                let result = {};

                try {
                    result = await response.json();
                } catch (error) {
                    result = {};
                }

                if (!response.ok) {

                    const errorMessage =
                        result.errors && result.errors.length
                            ? result.errors
                                .map(error => error.message)
                                .join(", ")
                            : "We could not submit your payment details. Please try again.";

                    throw new Error(errorMessage);
                }

                if (paymentStatus) {

                    paymentStatus.value =
                        "Pending verification";
                }

                showPaymentMessage(
                    "Your payment details have been submitted. Your payment is still pending verification. Please send your screenshot through Telegram.",
                    "success"
                );

                if (proofSection) {

                    proofSection.hidden = false;

                    proofSection.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }

                const formControls =
                    paymentForm.querySelectorAll(
                        "input, select, textarea, button"
                    );

                formControls.forEach(function (control) {
                    control.disabled = true;
                });

                if (paymentSubmit) {

                    paymentSubmit.textContent =
                        "Payment Details Submitted";
                }

            } catch (error) {

                console.error(
                    "Payment submission error:",
                    error
                );

                showPaymentMessage(
                    error.message ||
                    "Something went wrong. Please check your internet connection and try again.",
                    "error"
                );

                paymentSubmitting = false;

                if (paymentSubmit) {

                    paymentSubmit.disabled = false;

                    paymentSubmit.textContent =
                        "Submit Payment Confirmation";
                }
            }
        }
    );

});



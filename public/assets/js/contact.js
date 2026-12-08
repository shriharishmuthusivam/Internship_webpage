/* ==========================================================================
   Contact form — client validation + Firestore submission
   The Firebase SDK is dynamically imported only when the form is actually
   submitted AND configuration is present, so unconfigured sites stay light.
   ========================================================================== */

import { firebaseConfig, CONTACT_COLLECTION, isConfigured } from "./firebase-config.js";

(function () {
    "use strict";

    var form = document.getElementById("contact-form");
    if (!form) return;

    var statusEl = document.getElementById("form-status");
    var submitBtn = document.getElementById("contact-submit");
    var btnLabel = submitBtn ? submitBtn.querySelector(".btn-label") : null;
    var btnSpinner = submitBtn ? submitBtn.querySelector(".spinner-border") : null;

    var fields = {
        name: document.getElementById("cf-name"),
        email: document.getElementById("cf-email"),
        subject: document.getElementById("cf-subject"),
        message: document.getElementById("cf-message")
    };

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var fbPromise = null;

    function setStatus(message, type) {
        if (!statusEl) return;
        statusEl.textContent = message || "";
        statusEl.classList.remove("success", "error");
        if (type) statusEl.classList.add(type);
    }

    function setFieldError(field, message) {
        if (!field) return;
        var feedback = document.getElementById(field.id + "-error");
        if (message) {
            field.classList.add("is-invalid");
            field.setAttribute("aria-invalid", "true");
            if (feedback) feedback.textContent = message;
        } else {
            field.classList.remove("is-invalid");
            field.removeAttribute("aria-invalid");
            if (feedback) feedback.textContent = "";
        }
    }

    function validate() {
        var errors = [];
        var name = fields.name ? fields.name.value.trim() : "";
        var email = fields.email ? fields.email.value.trim() : "";
        var subject = fields.subject ? fields.subject.value.trim() : "";
        var message = fields.message ? fields.message.value.trim() : "";

        setFieldError(fields.name, "");
        setFieldError(fields.email, "");
        setFieldError(fields.subject, "");
        setFieldError(fields.message, "");

        if (name.length < 2) {
            setFieldError(fields.name, "Please enter your name (at least 2 characters).");
            errors.push(fields.name);
        } else if (name.length > 100) {
            setFieldError(fields.name, "Name is too long.");
            errors.push(fields.name);
        }

        if (!emailPattern.test(email)) {
            setFieldError(fields.email, "Please enter a valid email address.");
            errors.push(fields.email);
        } else if (email.length > 200) {
            setFieldError(fields.email, "Email is too long.");
            errors.push(fields.email);
        }

        if (subject.length < 1) {
            setFieldError(fields.subject, "Please enter a subject.");
            errors.push(fields.subject);
        } else if (subject.length > 150) {
            setFieldError(fields.subject, "Subject is too long.");
            errors.push(fields.subject);
        }

        if (message.length < 10) {
            setFieldError(fields.message, "Please write at least 10 characters.");
            errors.push(fields.message);
        } else if (message.length > 5000) {
            setFieldError(fields.message, "Message is too long (max 5000 characters).");
            errors.push(fields.message);
        }

        return errors;
    }

    function getFirebase() {
        if (fbPromise) return fbPromise;

        fbPromise = (async function () {
            var appMod = await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js");
            var fsMod = await import("https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js");
            var app = appMod.initializeApp(firebaseConfig);
            var db = fsMod.getFirestore(app);
            return { fsMod: fsMod, db: db };
        })();

        return fbPromise;
    }

    function setLoading(isLoading) {
        if (!submitBtn) return;
        submitBtn.disabled = isLoading;
        if (btnLabel) btnLabel.textContent = isLoading ? "Sending…" : "Send Message";
        if (btnSpinner) btnSpinner.classList.toggle("d-none", !isLoading);
    }

    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        setStatus("");

        var honeypot = document.getElementById("cf-company");
        if (honeypot && honeypot.value.trim() !== "") {
            setStatus("Unable to submit. Please try again.", "error");
            return;
        }

        var errors = validate();
        if (errors.length) {
            setStatus("Please fix the highlighted fields and try again.", "error");
            if (errors[0]) errors[0].focus();
            return;
        }

        if (!isConfigured()) {
            setStatus(
                "The contact form is not configured yet. Please email shriharishmuthusivam@gmail.com directly.",
                "error"
            );
            return;
        }

        var payload = {
            name: fields.name.value.trim(),
            email: fields.email.value.trim(),
            subject: fields.subject.value.trim(),
            message: fields.message.value.trim(),
            userAgent: navigator.userAgent.slice(0, 500)
        };

        setLoading(true);

        try {
            var fb = await getFirebase();
            payload.createdAt = fb.fsMod.serverTimestamp();
            await fb.fsMod.addDoc(fb.fsMod.collection(fb.db, CONTACT_COLLECTION), payload);

            form.reset();
            setStatus("Thank you! Your message has been sent. I'll get back to you soon.", "success");
        } catch (error) {
            setStatus(
                "Sorry, your message could not be sent right now. Please email shriharishmuthusivam@gmail.com instead.",
                "error"
            );
            if (window.console && console.error) {
                console.error("Contact form submission failed:", error);
            }
        } finally {
            setLoading(false);
        }
    });

    Object.keys(fields).forEach(function (key) {
        var field = fields[key];
        if (!field) return;
        field.addEventListener("input", function () {
            if (field.classList.contains("is-invalid")) {
                setFieldError(field, "");
            }
        });
    });
})();

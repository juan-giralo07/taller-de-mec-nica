/* ===== Taller Mecánica — JavaScript ===== */

const $ = (id) => document.getElementById(id);

function toast(message){
    const t = $("toast");
    const msg = $("toastMsg");
    const close = $("toastClose");
    if(!t || !msg || !close) return;

    msg.textContent = message;
    t.hidden = false;
    t.dataset.open = "1";

  // show
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
    t.hidden = true;
    delete t.dataset.open;
}, 4200);
}

function bindToast(){
    const t = $("toast");
    const close = $("toastClose");
    if(!t || !close) return;
    close.addEventListener("click", () => {
    t.hidden = true;
    delete t.dataset.open;
});
}

function setupNav(){
    const toggle = document.querySelector(".nav__toggle");
    const menu = $("menu");
    if(!toggle || !menu) return;

    toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
});

  // Close menu on link click (mobile)
menu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
        if(menu.classList.contains("open")){
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
    }
    });
});
}

function setupYear(){
    const y = $("year");
    if(y) y.textContent = String(new Date().getFullYear());
}

function sugerenciaServicio(){
    const select = $("servicioRapido");
    const marca = $("marca");
    const mensaje = $("mensajeRapido");
    const btn = $("btnSugerencia");
    const out = $("resultSugerencia");
    if(!select || !btn || !out) return;

    const hints = {
    "Mantenimiento preventivo": [
        "Revisaremos niveles (aceite, refrigerante, frenos) y cambiaremos lo necesario según kilometraje.",
        "Incluiremos inspección visual de correas, mangueras y estado general."
    ],
    "Frenos": [
        "Revisaremos pastillas/discos, desgaste, estado del líquido y pruebas de frenado.",
        "Verificaremos fugas y posibles vibraciones al frenar."
    ],
    "Suspensión": [
        "Inspección de amortiguadores, rótulas y bujes para detectar holguras.",
        "Sugerimos alineación/balanceo si se detecta desajuste."
    ],
    "Motor": [
        "Aplicaremos escaneo y revisaremos sensores/consumos para acotar la causa.",
        "Comprobaremos compresión/tiempos y posibles fugas según el síntoma."
    ],
    "Aire acondicionado": [
        "Verificamos compresor, presión, fugas y carga del sistema.",
        "Recomendamos mantenimiento o reparación según resultados."
    ],
    "Transmisión": [
        "Revisión de embrague/caja según síntomas (patina, jalonea, vibra).",
        "Probaremos cambios y condiciones del sistema de lubricación."
    ],
    "Electricidad": [
        "Pruebas de batería/alternador y sistema de arranque.",
        "Detectamos consumo anormal y revisamos conexiones/cables."
    ]
};

btn.addEventListener("click", () => {
    const servicio = select.value;
    const m = (marca.value || "").trim();
    const det = (mensaje.value || "").trim();

    if(!servicio){
        out.textContent = "Selecciona un servicio para darte una sugerencia inicial.";
        out.style.borderStyle = "solid";
        out.style.borderColor = "rgba(255,92,122,.45)";
    return;
    }

    const lines = hints[servicio] || ["Revisaremos el sistema para encontrar la causa raíz.", "Te compartiremos opciones antes de reparar."];
    const marcaTxt = m ? ` para ${m}` : "";
    const detTxt = det ? `\n\nDetalle que nos indicaste: “${det}”` : "";

    out.innerHTML = `<strong>Sugerencia${marcaTxt}:</strong><br/>• ${lines[0]}<br/>• ${lines[1]}${detTxt}`;
    out.style.borderStyle = "dashed";
    out.style.borderColor = "rgba(255,255,255,.16)";
});
}

function setupCalculator(){
    const tipo = $("tipoServicio");
    const nivel = $("nivel");
    const rangeBox = $("rangeBox");
    const btn = $("btnCalcular");
    if(!tipo || !nivel || !rangeBox || !btn) return;

const base = {
    b: {label:"Frenos", min:55, max:220},
    s: {label:"Suspensión", min:70, max:260},
    m: {label:"Motor", min:60, max:320},
    t: {label:"Transmisión / embrague", min:120, max:650},
    a: {label:"Aire acondicionado", min:65, max:300},
    e: {label:"Electricidad", min:45, max:240}
};

const mult = {
    1: 1.0,
    2: 1.15,
    3: 1.35
};

btn.addEventListener("click", () => {
    const k = tipo.value;
    const n = Number(nivel.value);

    if(!k || !base[k] || !mult[n]){
        rangeBox.textContent = "Elige servicio y nivel de urgencia.";
        rangeBox.style.borderColor = "rgba(255,92,122,.45)";
        return;
    }

    const b = base[k];
    const m = mult[n];
    const min = Math.round(b.min * m);
    const max = Math.round(b.max * m);

    rangeBox.textContent = `$${min} – $${max} (estimado)`;
    rangeBox.style.borderColor = "rgba(255,255,255,.16)";

    toast(`Rango estimado listo: ${b.label} — $${min} a $${max}.`);
});
}

function setupContactForm(){
    const form = $("contactForm");
    if(!form) return;

    const nombre = $("nombre");
    const telefono = $("telefono");
    const detalle = $("detalle");
    const errNombre = $("errNombre");
    const errTelefono = $("errTelefono");
    const errDetalle = $("errDetalle");
    const status = $("formStatus");
    const btnDemo = $("btnDemo");

    const telefonoRegex = /^[0-9+\s()-]{7,}$/;

    function setErr(el, msg){
    if(!el) return;
    el.textContent = msg || "";
}

function validate(){
    let ok = true;

    const n = (nombre.value || "").trim();
    const t = (telefono.value || "").trim();
    const d = (detalle.value || "").trim();

    if(n.length < 2){ setErr(errNombre, "Escribe tu nombre."); ok = false; }
    else setErr(errNombre, "");

    if(!telefonoRegex.test(t)){
        setErr(errTelefono, "Teléfono inválido. Ej: 55 1234 5678");
        ok = false;
    } else setErr(errTelefono, "");

    if(d.length < 10){ setErr(errDetalle, "Describe el problema (mín. 10 caracteres)."); ok = false; }
    else setErr(errDetalle, "");

    return ok;
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "";

    if(!validate()){
        status.textContent = "Revisa los campos marcados antes de enviar.";
        status.style.borderColor = "rgba(255,92,122,.45)";
        toast("Faltan datos en el formulario.");
        return;
    }

    const payload = Object.fromEntries(new FormData(form).entries());

    // Demo: not sending anywhere.
    status.textContent = "Solicitud lista. (Demo) Copiamos la información para que la pegues en WhatsApp/correo.";
    status.style.borderColor = "rgba(53,208,127,.45)";

    toast("Solicitud preparada.");

    const resumen = [
        `Nombre: ${payload.nombre}`,
        `Teléfono: ${payload.telefono}`,
        payload.correo ? `Correo: ${payload.correo}` : null,
        `Auto: ${payload.auto}`,
        `Motivo: ${payload.motivo}`,
        `Preferencia: ${payload.preferencia}`,
        `Detalle: ${payload.detalle}`
    ].filter(Boolean).join("\n");

    navigator.clipboard?.writeText(resumen).catch(() => {});
});

    if(btnDemo){
        btnDemo.addEventListener("click", () => {
        $("nombre").value = "María Gómez";
        $("telefono").value = "55 9876 5432";
        $("correo").value = "maria.gomez@email.com";
        $("auto").value = "Nissan Versa 2015";
        $("motivo").value = "Frenos";
        $("preferencia").value = "WhatsApp";
        $("detalle").value = "Siento vibración al frenar desde hace 2 semanas. A veces suena un chillido.";
        setErr(errNombre, "");
        setErr(errTelefono, "");
        setErr(errDetalle, "");
        status.textContent = "Ejemplo cargado. Puedes enviar para ver el comportamiento.";
        status.style.borderColor = "rgba(255,255,255,.10)";
    });
}
}

function setupDetailsUX(){
  // Add small animation by toggling class
    document.querySelectorAll("details.qa").forEach((d) => {
    d.addEventListener("toggle", () => {
        d.style.borderColor = d.open ? "rgba(76,201,240,.35)" : "rgba(255,255,255,.10)";
    });
    });
}

function setupGallery(){
  // no-op for now; keep structure for future
}

(function init(){
    setupYear();
    bindToast();
    setupNav();
    setupGallery();
    sugerenciaServicio();
    setupCalculator();
    setupContactForm();
    setupDetailsUX();
})();


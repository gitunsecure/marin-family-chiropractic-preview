/* ==========================================================================
   Marin Family Chiropractic — Growth Engine Client Module
   - Unified JaneApp Booking Modal (Real Clinic Hours + Direct Deep Links)
   - Persistent Mobile Call / Text / Book Bar
   - 30-Second Interactive Care Triage Quiz
   - Lead Magnet Instant Unlock & Analytics Attribution Hooks (GA4 / CallRail ready)
   ========================================================================== */

(function () {
  window.dataLayer = window.dataLayer || [];

  const JANE_LINKS = {
    chiro: "https://marinfamilychiropractic.janeapp.com/",
    shockwave: "https://marinfamilychiropractic.janeapp.com/",
    followup: "https://marinfamilychiropractic.janeapp.com/",
    gift: "https://marinfamilychiropractic.janeapp.com/"
  };

  function trackEvent(eventName, detail) {
    const payload = Object.assign({ event: eventName, timestamp: new Date().toISOString() }, detail || {});
    window.dataLayer.push(payload);
  }

  // Inject sticky mobile Call | Text | Book action bar on every page
  function ensureMobileStickyBar() {
    if (document.getElementById("mfc-mobile-bar")) return;
    const bar = `
      <div id="mfc-mobile-bar" class="mobile-sticky-bar" role="region" aria-label="Quick contact and booking">
        <a href="tel:4154969303" onclick="window.MFC.track('phone_click', {source:'mobile_bar'})" style="background:var(--bg-band);color:var(--brand-navy);border:1px solid var(--border-strong);">Call</a>
        <a href="sms:4154969303" onclick="window.MFC.track('sms_click', {source:'mobile_bar'})" style="background:var(--bg-mist);color:var(--brand-teal);border:1px solid #b8d8dc;">Text Us</a>
        <button type="button" onclick="window.MFC.openBooking('chiro')" style="background:var(--brand-teal);color:#ffffff;border:none;">Book Online</button>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", bar);
  }

  function ensureBookingModal() {
    if (document.getElementById("mfc-booking-modal")) return;

    const modalHtml = `
      <div id="mfc-booking-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="mfc-booking-title">
        <div class="modal-box">
          <div class="modal-header">
            <div>
              <div style="font-size:0.72rem;text-transform:uppercase;letter-spacing:0.1em;color:#a8dce0;font-weight:700;">
                Online Scheduling · Dr. Vicki Garfola, DC
              </div>
              <h3 id="mfc-booking-title">Book Your Appointment</h3>
            </div>
            <button type="button" class="modal-close" aria-label="Close booking window" onclick="window.MFC.closeBooking()">&times;</button>
          </div>

          <div id="mfc-booking-form" class="modal-body">
            <div>
              <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--ink-muted);margin-bottom:8px;">
                1. Choose Appointment Type
              </div>
              <div style="display:flex;flex-direction:column;gap:8px;">
                <button type="button" class="service-option selected" data-svc="chiro" onclick="window.MFC.selectService('chiro')">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <strong style="font-size:0.92rem;color:var(--ink-primary);">Complimentary Chiropractic Consult (New Patients)</strong>
                    <strong style="font-size:0.92rem;color:var(--brand-teal);">$0</strong>
                  </div>
                  <div style="font-size:0.78rem;color:var(--ink-muted);margin-top:3px;">
                    Review your health history with Dr. Vicki to verify fit. Normal exam/treatment fees apply only if you agree to proceed.
                  </div>
                </button>

                <button type="button" class="service-option" data-svc="shockwave" onclick="window.MFC.selectService('shockwave')">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <strong style="font-size:0.92rem;color:var(--ink-primary);">Focal Shockwave Consult &amp; Scan (PiezoWave 2)</strong>
                    <strong style="font-size:0.92rem;color:var(--brand-gold);">$225</strong>
                  </div>
                  <div style="font-size:0.78rem;color:var(--ink-muted);margin-top:3px;">
                    Diagnostic scan + plan for plantar fasciitis, tennis/pickleball elbow, Achilles, knee, or shoulder pain. Credited toward 5-Session Bundle. HSA/FSA eligible.
                  </div>
                </button>

                <button type="button" class="service-option" data-svc="followup" onclick="window.MFC.selectService('followup')">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <strong style="font-size:0.92rem;color:var(--ink-primary);">Established Patient Follow-Up / Membership Visit</strong>
                    <strong style="font-size:0.85rem;color:var(--brand-teal);">Returning</strong>
                  </div>
                  <div style="font-size:0.78rem;color:var(--ink-muted);margin-top:3px;">
                    Joint motion assessment, soft tissue therapy, and gentle adjustment for established patients.
                  </div>
                </button>

                <button type="button" class="service-option" data-svc="gift" onclick="window.MFC.selectService('gift')">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <strong style="font-size:0.92rem;color:var(--ink-primary);">Digital Gift Card (via JaneApp)</strong>
                    <strong style="font-size:0.85rem;color:var(--brand-teal);">Custom</strong>
                  </div>
                  <div style="font-size:0.78rem;color:var(--ink-muted);margin-top:3px;">
                    Instant digital gift card redeemable for chiropractic adjustments or PiezoWave 2 Shockwave sessions.
                  </div>
                </button>
              </div>
            </div>

            <div id="mfc-slot-picker">
              <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:var(--ink-muted);margin-bottom:8px;">
                2. Real Clinic Availability (Mon/Wed 12–6 · Tue 10–12 · Fri 10–4)
              </div>
              <div class="slot-grid">
                <button type="button" class="slot-pill selected" onclick="window.MFC.pickSlot(this, 'Fri · 10:30 AM')">Fri · 10:30 AM</button>
                <button type="button" class="slot-pill" onclick="window.MFC.pickSlot(this, 'Fri · 1:45 PM')">Fri · 1:45 PM</button>
                <button type="button" class="slot-pill" onclick="window.MFC.pickSlot(this, 'Mon · 12:30 PM')">Mon · 12:30 PM</button>
                <button type="button" class="slot-pill" onclick="window.MFC.pickSlot(this, 'Mon · 4:15 PM')">Mon · 4:15 PM</button>
                <button type="button" class="slot-pill" onclick="window.MFC.pickSlot(this, 'Tue · 10:45 AM')">Tue · 10:45 AM</button>
                <button type="button" class="slot-pill" onclick="window.MFC.pickSlot(this, 'Wed · 3:00 PM')">Wed · 3:00 PM</button>
              </div>
            </div>

            <div style="background:var(--bg-canvas);border:1px solid var(--border-hairline);border-radius:10px;padding:12px 14px;font-size:0.78rem;color:var(--ink-muted);line-height:1.5;">
              <strong style="color:var(--ink-primary);">Friendly Policy:</strong> Your time is reserved 1-on-1 with Dr. Vicki. Complimentary consultations are $0 unless you decide to proceed with an exam. Please provide 24 hours&rsquo; notice for rescheduling (missed appointments may incur a $90 fee).
            </div>

            <div style="display:flex;flex-direction:column;gap:8px;">
              <button type="button" class="btn btn-primary btn-block" onclick="window.MFC.confirmDemo()">
                Preview Confirmation in Sandbox
              </button>
              <a id="mfc-jane-deep-link" href="${JANE_LINKS.chiro}" target="_blank" rel="noopener noreferrer" onclick="window.MFC.track('janeapp_outbound_click', {service: window.MFC.getService()})" class="btn btn-secondary btn-block btn-sm">
                Continue to Live JaneApp Portal &rarr;
              </a>
            </div>
          </div>

          <div id="mfc-booking-done" class="modal-body" style="display:none;text-align:center;padding:30px 24px;">
            <div style="width:48px;height:48px;border-radius:50%;background:var(--bg-mist);color:var(--brand-teal);display:flex;align-items:center;justify-content:center;font-size:1.3rem;font-weight:700;margin:0 auto;">✓</div>
            <h3 style="margin-top:4px;">Appointment Held (Sandbox Preview)</h3>
            <p id="mfc-booking-summary" class="muted" style="font-size:0.9rem;margin:0;"></p>
            <div style="text-align:left;background:var(--bg-canvas);border:1px solid var(--border-hairline);border-radius:12px;padding:14px 16px;font-size:0.82rem;color:var(--ink-body);">
              <strong style="color:var(--brand-teal);display:block;margin-bottom:6px;">Automated JaneApp Confirmation Includes:</strong>
              <div>• Mobile digital intake link (3 min)</div>
              <div>• Building D, Suite 230 arrival guide &amp; parking directions</div>
              <div>• 24-hour SMS reminder + direct text line (415) 496-9303</div>
            </div>
            <div style="display:flex;gap:10px;justify-content:center;margin-top:6px;">
              <button type="button" class="btn btn-secondary btn-sm" onclick="window.MFC.closeBooking()">Back to Website</button>
              <a href="${JANE_LINKS.chiro}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Live JaneApp &rarr;</a>
            </div>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML("beforeend", modalHtml);
    const overlay = document.getElementById("mfc-booking-modal");
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) window.MFC.closeBooking();
    });
  }

  let currentSvc = "chiro";
  let currentSlot = "Fri · 10:30 AM";

  // Interactive 30-Second Triage Quiz Controller
  const triageState = { area: "", duration: "", tried: "" };

  function renderTriageResult(container) {
    const isShockwave =
      triageState.area === "plantar" ||
      triageState.area === "tendon" ||
      (triageState.duration === "chronic" && triageState.tried === "plateau");

    trackEvent("triage_completed", {
      area: triageState.area,
      duration: triageState.duration,
      tried: triageState.tried,
      recommendation: isShockwave ? "shockwave" : "chiro"
    });

    if (isShockwave) {
      container.innerHTML = `
        <div style="background:var(--bg-mist);border:1px solid #b8d8dc;border-radius:14px;padding:22px;display:flex;flex-direction:column;gap:14px;">
          <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--brand-gold);">Recommended Best Fit</div>
          <h3 style="font-size:1.5rem;">PiezoWave 2 Focal Shockwave Consult &amp; Diagnostic Scan ($225)</h3>
          <p class="muted" style="margin:0;font-size:0.93rem;">
            Because stubborn tendon or myofascial pain responds best to targeted acoustic tissue remodeling, we recommend starting with a <strong>PiezoWave 2 Diagnostic Scan</strong>. Your $225 consult can be credited toward our <strong>5-Session Shockwave Recovery Protocol</strong> (HSA/FSA eligible, zero downtime).
          </p>
          <div class="cta-row">
            <button type="button" class="btn btn-primary" onclick="window.MFC.openBooking('shockwave')">Book Shockwave Consult ($225)</button>
            <a href="shockwave-therapy.html" class="btn btn-secondary">See How PiezoWave 2 Works</a>
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.MFC.resetTriage()">Start Over</button>
          </div>
        </div>
      `;
    } else {
      const prenatalCopy =
        triageState.area === "prenatal"
          ? "Dr. Vicki specializes in gentle, low-force pregnancy, postpartum, and family care (including spinal fusion histories)."
          : "Dr. Vicki combines unrushed gentle adjustments with ART, Graston, cupping, and rehab stretches to address the root cause.";
      container.innerHTML = `
        <div style="background:var(--bg-mist);border:1px solid #b8d8dc;border-radius:14px;padding:22px;display:flex;flex-direction:column;gap:14px;">
          <div style="font-size:0.74rem;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--brand-seafoam);">Recommended Best Fit</div>
          <h3 style="font-size:1.5rem;">Complimentary Chiropractic Consultation ($0)</h3>
          <p class="muted" style="margin:0;font-size:0.93rem;">
            Start with a relaxed, no-obligation <strong>$0 consultation</strong> in Corte Madera so Dr. Vicki can review your history and verify how to help. ${prenatalCopy}
          </p>
          <div class="cta-row">
            <button type="button" class="btn btn-primary" onclick="window.MFC.openBooking('chiro')">Book Free Consult ($0)</button>
            <a href="${triageState.area === "prenatal" ? "prenatal-family.html" : "new-patients.html"}" class="btn btn-secondary">Learn What to Expect</a>
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.MFC.resetTriage()">Start Over</button>
          </div>
        </div>
      `;
    }
  }

  function renderTriageStep(step) {
    const container = document.getElementById("mfc-triage-stage");
    const fill = document.getElementById("mfc-triage-fill");
    const label = document.getElementById("mfc-triage-step-label");
    if (!container) return;

    if (step === 1) {
      if (fill) fill.style.width = "33%";
      if (label) label.textContent = "Step 1 of 3 · Select primary concern";
      container.innerHTML = `
        <div class="triage-options">
          <button type="button" class="triage-opt" onclick="window.MFC.triageAnswer(1, 'plantar')">
            <strong>Heel, Foot or Achilles Pain</strong>
            <span>Plantar fasciitis, Achilles tendonitis, shin splints</span>
          </button>
          <button type="button" class="triage-opt" onclick="window.MFC.triageAnswer(1, 'tendon')">
            <strong>Elbow, Shoulder, Knee or Hip Tendon Pain</strong>
            <span>Tennis/pickleball elbow, runner&rsquo;s knee, rotator cuff, bursitis</span>
          </button>
          <button type="button" class="triage-opt" onclick="window.MFC.triageAnswer(1, 'prenatal')">
            <strong>Pregnancy, Postpartum or Family Care</strong>
            <span>Pelvic/SI pain, nursing neck strain, toddler lifting, kids</span>
          </button>
          <button type="button" class="triage-opt" onclick="window.MFC.triageAnswer(1, 'spine')">
            <strong>Back, Neck, Sciatica or Posture Tightness</strong>
            <span>Stiff neck, headaches, disc/nerve irritation, desk strain</span>
          </button>
        </div>
      `;
    } else if (step === 2) {
      if (fill) fill.style.width = "66%";
      if (label) label.textContent = "Step 2 of 3 · How long has this bothered you?";
      container.innerHTML = `
        <div class="triage-options">
          <button type="button" class="triage-opt" onclick="window.MFC.triageAnswer(2, 'recent')">
            <strong>Recent (Under 4 Weeks)</strong>
            <span>New flare-up, recent strain, or early pregnancy discomfort</span>
          </button>
          <button type="button" class="triage-opt" onclick="window.MFC.triageAnswer(2, 'chronic')">
            <strong>Persistent or Chronic (6+ Weeks)</strong>
            <span>Nagging pain that keeps returning during work or exercise</span>
          </button>
        </div>
      `;
    } else if (step === 3) {
      if (fill) fill.style.width = "100%";
      if (label) label.textContent = "Step 3 of 3 · Previous treatments";
      container.innerHTML = `
        <div class="triage-options">
          <button type="button" class="triage-opt" onclick="window.MFC.triageAnswer(3, 'plateau')">
            <strong>Rest, Ice, Stretching or PT Haven&rsquo;t Fully Solved It</strong>
            <span>Looking for a non-surgical breakthrough without cortisone</span>
          </button>
          <button type="button" class="triage-opt" onclick="window.MFC.triageAnswer(3, 'first')">
            <strong>First Time Seeking Professional Care / Want Maintenance</strong>
            <span>Looking for a gentle, thorough evaluation &amp; plan</span>
          </button>
        </div>
      `;
    }
  }

  window.MFC = {
    track: trackEvent,
    getService: function () {
      return currentSvc;
    },
    openBooking: function (svc) {
      ensureBookingModal();
      const overlay = document.getElementById("mfc-booking-modal");
      document.getElementById("mfc-booking-form").style.display = "flex";
      document.getElementById("mfc-booking-done").style.display = "none";
      this.selectService(svc || "chiro");
      overlay.classList.add("open");
      trackEvent("booking_modal_opened", { default_service: svc || "chiro" });
    },
    closeBooking: function () {
      const overlay = document.getElementById("mfc-booking-modal");
      if (overlay) overlay.classList.remove("open");
    },
    selectService: function (svc) {
      currentSvc = svc;
      document.querySelectorAll("#mfc-booking-modal .service-option").forEach(function (el) {
        el.classList.toggle("selected", el.dataset.svc === svc);
      });
      const slotPicker = document.getElementById("mfc-slot-picker");
      if (slotPicker) slotPicker.style.display = svc === "gift" ? "none" : "block";
      const deepLink = document.getElementById("mfc-jane-deep-link");
      if (deepLink) deepLink.href = JANE_LINKS[svc] || JANE_LINKS.chiro;
      trackEvent("booking_service_selected", { service: svc });
    },
    pickSlot: function (btn, label) {
      currentSlot = label;
      document.querySelectorAll("#mfc-booking-modal .slot-pill").forEach(function (el) {
        el.classList.remove("selected");
      });
      btn.classList.add("selected");
    },
    confirmDemo: function () {
      const labels = {
        chiro: "Complimentary Chiropractic Consultation ($0)",
        shockwave: "Focal Shockwave Consult & Diagnostic Scan ($225)",
        followup: "Established Patient / Maintenance Visit",
        gift: "Digital Gift Card via JaneApp"
      };
      const text =
        currentSvc === "gift"
          ? "Ready to customize and email a " + labels[currentSvc] + "."
          : labels[currentSvc] + " selected for " + currentSlot + " at 45 San Clemente Dr., Suite D230, Corte Madera.";
      document.getElementById("mfc-booking-summary").textContent = text;
      document.getElementById("mfc-booking-form").style.display = "none";
      document.getElementById("mfc-booking-done").style.display = "flex";
      trackEvent("booking_sandbox_confirmed", { service: currentSvc, slot: currentSlot });
    },
    toggleMobileMenu: function () {
      const drawer = document.getElementById("mobile-drawer");
      if (drawer) drawer.classList.toggle("open");
    },
    triageAnswer: function (step, val) {
      if (step === 1) {
        triageState.area = val;
        renderTriageStep(2);
      } else if (step === 2) {
        triageState.duration = val;
        renderTriageStep(3);
      } else if (step === 3) {
        triageState.tried = val;
        renderTriageResult(document.getElementById("mfc-triage-stage"));
        const label = document.getElementById("mfc-triage-step-label");
        if (label) label.textContent = "Personalized Recommendation Ready";
      }
    },
    resetTriage: function () {
      triageState.area = "";
      triageState.duration = "";
      triageState.tried = "";
      renderTriageStep(1);
    },
    unlockLeadMagnet: function (e, guideId, magnetName) {
      e.preventDefault();
      const guide = document.getElementById(guideId);
      if (guide) guide.classList.add("visible");
      trackEvent("lead_magnet_unlocked", { magnet: magnetName });
      e.target.reset();
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    ensureMobileStickyBar();
    renderTriageStep(1);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") window.MFC.closeBooking();
  });
})();

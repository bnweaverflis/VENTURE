// =====================================================================
//  Form handling for the booking, waitlist and contractor forms.
//  Sends the form to the endpoint in site.js (e.g. Formspree) without
//  leaving the page, then shows a confirmation message.
//  You shouldn't need to edit this file.
// =====================================================================

const money = (n) => '$' + Number(n).toLocaleString('en-US', Number.isInteger(Number(n)) ? {} : { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// ---------- sending ----------
document.querySelectorAll('form[data-ajax]').forEach((form) => {
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');

  const show = (kind, html) => {
    status.className = 'form-status ' + kind;
    status.innerHTML = html;
    status.hidden = false;
    status.focus();
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const endpoint = form.getAttribute('action');
    const phone = form.dataset.phone;
    if (!endpoint) {
      show('err', `Online requests aren't connected yet. Please call us at <a href="tel:${phone}">${form.dataset.phoneLabel}</a>.`);
      return;
    }

    const label = button.textContent;
    button.disabled = true;
    button.textContent = 'Sending…';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error('Bad response ' + res.status);
      // Success: hide the fields, show the thank-you message
      const ok = form.parentElement.querySelector('.form-success');
      form.hidden = true;
      ok.hidden = false;
      ok.focus();
      ok.scrollIntoView({ block: 'center' });
    } catch (err) {
      show(
        'err',
        `Sorry, something went wrong and your request was not sent. Please try again, or call us at <a href="tel:${phone}">${form.dataset.phoneLabel}</a>.`
      );
      button.disabled = false;
      button.textContent = label;
    }
  });
});

// ---------- live price estimate (Book page) ----------
const dataEl = document.getElementById('pricing-data');
const bookForm = document.getElementById('booking-form');
if (dataEl && bookForm) {
  const P = JSON.parse(dataEl.textContent);
  const out = document.getElementById('estimate');
  const hidden = bookForm.querySelector('input[name="estimate"]');

  const update = () => {
    const fd = new FormData(bookForm);
    const rental = P.rentals.find((r) => r.id === fd.get('rental'));
    const town = P.towns.find((t) => t.name === fd.get('town'));
    const sameDay = fd.get('same_day') === 'yes';

    if (!rental) {
      out.innerHTML = '<p class="est-empty">Pick a rental length to see your price.</p>';
      hidden.value = '';
      return;
    }

    const lines = [[`15-yard, ${rental.label} (${rental.tonsIncluded} tons included)`, rental.price]];
    let total = rental.price;
    let note = '';
    if (town && town.zone === 2) {
      lines.push([`Zone 2 delivery (${town.name})`, P.fees.zone2]);
      total += P.fees.zone2;
    } else if (!town && fd.get('town') === 'Other') {
      note = "We'll confirm the delivery price for your location.";
    } else if (!town) {
      note = 'Choose your town to include any delivery charge.';
    }
    if (sameDay) {
      lines.push(['Same-day delivery (if available)', P.fees.sameDay]);
      total += P.fees.sameDay;
    }

    out.innerHTML =
      '<dl class="est-lines">' +
      lines.map(([k, v]) => `<div><dt>${k}</dt><dd>${money(v)}</dd></div>`).join('') +
      `<div class="est-total"><dt>Estimated total</dt><dd>${money(total)}</dd></div></dl>` +
      (note ? `<p class="est-note">${note}</p>` : '') +
      `<p class="est-note">Extra days ${money(P.fees.extraDay)}/day. Over the included weight: ${money(P.fees.overweightPerTon)}/ton, prorated.</p>`;

    hidden.value = lines.map(([k, v]) => `${k}: ${money(v)}`).join(' | ') + ` | TOTAL: ${money(total)}` + (note ? ` (${note})` : '');
  };

  bookForm.addEventListener('change', update);
  bookForm.addEventListener('input', update);
  update();
}

// ---------- start date can't be in the past ----------
document.querySelectorAll('input[type="date"][data-min-today]').forEach((el) => {
  const d = new Date();
  el.min = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
});

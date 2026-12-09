/**
 * PAES Serviços — Interactive B2B Proposal Qualifier -> WhatsApp
 * Syncs bidirectionally with the 8 horizontal story slides without disrupting scroll position.
 */

const WHATSAPP_NUMBER = '5596981413331';

export function initQualifier() {
  const serviceChips = Array.from(document.querySelectorAll('[data-service-chip]'));
  const locationChips = Array.from(document.querySelectorAll('[data-location-chip]'));
  const summaryEl = document.getElementById('qualifier-summary');
  const submitBtn = document.getElementById('whatsapp-submit');
  const storySelectBtns = Array.from(document.querySelectorAll('[data-select-service]'));

  if (!submitBtn || serviceChips.length === 0) return;

  const selectedServices = new Set();
  let selectedLocation = '';

  function buildWhatsAppMessage() {
    const servicesList = Array.from(selectedServices);
    const lines = [
      'Olá, equipe PAES Serviços! Gostaria de solicitar uma proposta comercial.',
      '',
    ];

    if (servicesList.length > 0) {
      lines.push(`• Serviços de interesse: ${servicesList.join(', ')}`);
    } else {
      lines.push('• Serviços de interesse: A definir em conversa');
    }

    if (selectedLocation) {
      lines.push(`• Tipo de local: ${selectedLocation}`);
    }

    lines.push('• Origem: Site institucional PAES Serviços');
    lines.push('');
    lines.push('Aguardo retorno para alinharmos os detalhes da operação.');

    return lines.join('\n');
  }

  function syncUI() {
    // Sync qualifier chips
    serviceChips.forEach((chip) => {
      const name = chip.dataset.serviceChip;
      chip.setAttribute('aria-pressed', String(selectedServices.has(name)));
    });

    // Sync slide buttons ("Incluir na proposta" <-> "Incluído ✓")
    storySelectBtns.forEach((btn) => {
      const name = btn.dataset.selectService;
      const isIncluded = selectedServices.has(name);
      const labelSpan = btn.querySelector('span');
      btn.classList.toggle('is-included', isIncluded);
      btn.setAttribute('aria-pressed', String(isIncluded));
      if (labelSpan) {
        labelSpan.textContent = isIncluded ? 'Incluído ✓' : 'Incluir na proposta';
      }
    });

    const message = buildWhatsAppMessage();
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    submitBtn.href = url;

    if (!summaryEl) return;

    const servicesList = Array.from(selectedServices);
    if (servicesList.length === 0 && !selectedLocation) {
      summaryEl.innerHTML =
        'Selecione os serviços e o tipo de local acima para gerar sua mensagem personalizada no WhatsApp.';
      return;
    }

    const parts = [];
    if (servicesList.length > 0) {
      parts.push(`<strong>Serviços:</strong> ${servicesList.join(', ')}`);
    }
    if (selectedLocation) {
      parts.push(`<strong>Local:</strong> ${selectedLocation}`);
    }
    summaryEl.innerHTML = `${parts.join(' &nbsp;·&nbsp; ')}`;
  }

  function toggleService(name) {
    if (!name) return;
    if (selectedServices.has(name)) {
      selectedServices.delete(name);
    } else {
      selectedServices.add(name);
    }
    syncUI();
  }

  // Multi-select services in qualifier
  serviceChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      toggleService(chip.dataset.serviceChip);
    });
  });

  // Single-select location
  locationChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const loc = chip.dataset.locationChip;
      if (!loc) return;

      selectedLocation = selectedLocation === loc ? '' : loc;
      locationChips.forEach((c) => {
        c.setAttribute('aria-pressed', String(c.dataset.locationChip === selectedLocation));
      });
      syncUI();
    });
  });

  // Slide button toggles inclusion in place without jumping scroll position
  storySelectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleService(btn.dataset.selectService);
    });
  });

  syncUI();
}

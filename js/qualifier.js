/**
 * PAES Serviços — Interactive B2B Proposal Qualifier -> WhatsApp
 */

const WHATSAPP_NUMBER = '5596981413331';

export function initQualifier(scrollToTarget) {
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

  // Multi-select services
  serviceChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const name = chip.dataset.serviceChip;
      if (!name) return;

      if (selectedServices.has(name)) {
        selectedServices.delete(name);
        chip.setAttribute('aria-pressed', 'false');
      } else {
        selectedServices.add(name);
        chip.setAttribute('aria-pressed', 'true');
      }
      syncUI();
    });
  });

  // Single-select location
  locationChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const loc = chip.dataset.locationChip;
      if (!loc) return;

      const isAlreadySelected = selectedLocation === loc;
      selectedLocation = isAlreadySelected ? '' : loc;

      locationChips.forEach((c) => {
        c.setAttribute('aria-pressed', String(c.dataset.locationChip === selectedLocation));
      });
      syncUI();
    });
  });

  // Allow clicking "Incluir na proposta" inside any Story slide
  storySelectBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const serviceName = btn.dataset.selectService;
      if (!serviceName) return;

      selectedServices.add(serviceName);
      const matchingChip = serviceChips.find((c) => c.dataset.serviceChip === serviceName);
      if (matchingChip) {
        matchingChip.setAttribute('aria-pressed', 'true');
      }
      syncUI();

      if (typeof scrollToTarget === 'function') {
        scrollToTarget('#proposta');
      }
    });
  });

  syncUI();
}

import test from 'node:test';
import assert from 'node:assert/strict';
import { FAQ_ITEMS } from '../data/studioData';
import {
  buildServiceWhatsAppMessage,
  buildWhatsAppUrl,
  filterFaqItems,
  getOfferingById,
  getOfferingsByPillar,
  validateBriefingForm,
} from './projectEstimator';

test('getOfferingsByPillar returns exact catalog items for each distinct service line', () => {
  const erp = getOfferingsByPillar('erp-crm');
  const dev = getOfferingsByPillar('desenvolvimento');
  const gestao = getOfferingsByPillar('gestao');

  assert.equal(erp.length, 4);
  assert.equal(dev.length, 5);
  assert.equal(gestao.length, 3);
});

test('filterFaqItems returns all 10 FAQs by default and filters cleanly by category', () => {
  const all = filterFaqItems(FAQ_ITEMS, 'todas');
  const gestao = filterFaqItems(FAQ_ITEMS, 'Gestão & Contratação');
  assert.equal(all.length, 10);
  assert.ok(gestao.length > 0 && gestao.every((f) => f.category === 'Gestão & Contratação'));
});

test('validateBriefingForm catches missing or malformed fields', () => {
  const invalid = validateBriefingForm({
    name: '',
    company: '',
    email: 'invalido',
    phone: '123',
    description: 'curto',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.description);
});

test('validateBriefingForm accepts complete valid submission', () => {
  const valid = validateBriefingForm({
    name: 'Mariana Costa',
    company: 'Grupo Horizonte',
    email: 'mariana@horizonte.com.br',
    phone: '(18) 99162-1455',
    description: 'Precisamos implantar o ERP Essencial e organizar os indicadores mensais.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildWhatsAppUrl and buildServiceWhatsAppMessage target 5518991621455 with accurate offering info', () => {
  const offering = getOfferingById('erp-essencial');
  const msg = buildServiceWhatsAppMessage({
    offering,
    includeTraining: true,
    values: { name: 'Mariana', company: 'Horizonte' },
  });
  const url = buildWhatsAppUrl(msg);

  assert.ok(url.startsWith('https://wa.me/5518991621455?text='));
  assert.ok(msg.includes('ERP Essencial (R$ 139,90/mês)'));
  assert.ok(msg.includes('Treinamento adicional (R$ 79)'));
  assert.ok(msg.includes('Mariana'));
});

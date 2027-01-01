import { describe, expect, it } from 'vitest';
import { BOARD_TEMPLATES } from './template-definitions';
import ptBRTranslations from '../../i18n/translations/pt-BR';
import enTranslations from '../../i18n/translations/en';

describe('BOARD_TEMPLATES', () => {
  it('has unique ids and non-empty definitions', () => {
    const ids = BOARD_TEMPLATES.map((template) => template.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const template of BOARD_TEMPLATES) {
      expect(template.definition.trim().length).toBeGreaterThan(0);
    }
  });

  it('names and describes every template in Portuguese and English', () => {
    for (const template of BOARD_TEMPLATES) {
      expect(ptBRTranslations[template.nameKey]).toBeTruthy();
      expect(ptBRTranslations[template.descriptionKey]).toBeTruthy();
      expect(enTranslations[template.nameKey]).toBeTruthy();
      expect(enTranslations[template.descriptionKey]).toBeTruthy();
    }
  });

  it('ships the classroom templates as editable markdown outlines', () => {
    const lessonPlan = BOARD_TEMPLATES.find((t) => t.id === 'lessonPlan');
    const kwlChart = BOARD_TEMPLATES.find((t) => t.id === 'kwlChart');
    expect(lessonPlan?.kind).toBe('markdown');
    expect(lessonPlan?.definition).toContain('## Objetivo');
    expect(lessonPlan?.definition).toContain('## Fechamento');
    expect(kwlChart?.kind).toBe('markdown');
    expect(kwlChart?.definition).toContain('## O que já sei');
    expect(kwlChart?.definition).toContain('## O que aprendi');
  });
});

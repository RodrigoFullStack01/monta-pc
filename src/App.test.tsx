import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it } from 'vitest';
import { App } from './App';

beforeEach(() => { window.location.hash = ''; });
afterEach(cleanup);

it('avisa o conflito antes da escolha e resolve com a troca sugerida', async () => {
  const usuario = userEvent.setup();
  render(<App />);

  await usuario.click(screen.getByRole('button', { name: /Lume 5 600G/ }));
  const opcao = screen.getByRole('button', { name: /Serra A5 ATX/ });
  expect(opcao.textContent).toContain('O processador não encaixa');

  await usuario.click(opcao);
  expect(screen.getByText('1 problema impede a montagem')).toBeTruthy();

  await usuario.click(screen.getAllByRole('button', { name: /^Trocar/ })[0]!);
  expect(screen.queryByText('1 problema impede a montagem')).toBeNull();
  expect(screen.getByText(/Tudo certo até aqui/)).toBeTruthy();
});

it('abre uma montagem a partir do link', () => {
  window.location.hash = '#cpu-lume7.mb-serra-b650';
  render(<App />);
  expect(screen.getByText('O processador encaixa na placa-mãe')).toBeTruthy();
});
